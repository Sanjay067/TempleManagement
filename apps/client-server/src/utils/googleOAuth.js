const crypto = require('crypto');
const env = require('../config/env');

const GOOGLE_CERTS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const VALID_ISSUERS = new Set(['accounts.google.com', 'https://accounts.google.com']);

let cachedKeys = [];
let cacheExpiresAt = 0;

function decodeBase64UrlJson(segment) {
  const json = Buffer.from(segment, 'base64url').toString('utf8');
  return JSON.parse(json);
}

async function fetchGoogleCerts(forceRefresh = false) {
  if (!forceRefresh && cachedKeys.length > 0 && Date.now() < cacheExpiresAt) {
    return cachedKeys;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  let response;
  try {
    response = await fetch(GOOGLE_CERTS_URL, { signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const err = new Error('Unable to fetch Google signing keys.');
    err.status = 503;
    throw err;
  }

  const body = await response.json();
  const keys = Array.isArray(body?.keys) ? body.keys : [];
  if (keys.length === 0) {
    const err = new Error('Google signing keys response was empty.');
    err.status = 503;
    throw err;
  }

  const cacheControl = response.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlSeconds = maxAgeMatch ? parseInt(maxAgeMatch[1], 10) : 3600;

  cachedKeys = keys;
  cacheExpiresAt = Date.now() + ttlSeconds * 1000;
  return cachedKeys;
}

/**
 * Cryptographically verify a Google Identity Services ID token (RS256)
 * using Google's public JWK set and validate issuer, audience, and expiry.
 */
async function verifyGoogleIdToken(idToken) {
  const configuredClientIds = String(env.GOOGLE_CLIENT_ID || '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);

  if (configuredClientIds.length === 0) {
    const err = new Error('Google Sign-In is not configured on the server.');
    err.status = 503;
    throw err;
  }

  if (!idToken || typeof idToken !== 'string') {
    const err = new Error('Google credential token is required.');
    err.status = 400;
    throw err;
  }

  const parts = idToken.split('.');
  if (parts.length !== 3) {
    const err = new Error('Invalid Google ID token format.');
    err.status = 401;
    throw err;
  }

  let header;
  let payload;
  try {
    header = decodeBase64UrlJson(parts[0]);
    payload = decodeBase64UrlJson(parts[1]);
  } catch {
    const err = new Error('Malformed Google ID token.');
    err.status = 401;
    throw err;
  }

  if (header.alg !== 'RS256' || !header.kid) {
    const err = new Error('Unsupported Google ID token algorithm.');
    err.status = 401;
    throw err;
  }

  let keys = await fetchGoogleCerts(false);
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    keys = await fetchGoogleCerts(true);
    jwk = keys.find((k) => k.kid === header.kid);
  }

  if (!jwk) {
    const err = new Error('Unable to find matching Google signing key.');
    err.status = 401;
    throw err;
  }

  const publicKey = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  const signingInput = Buffer.from(`${parts[0]}.${parts[1]}`, 'utf8');
  const signature = Buffer.from(parts[2], 'base64url');
  const isSignatureValid = crypto.verify('RSA-SHA256', signingInput, publicKey, signature);

  if (!isSignatureValid) {
    const err = new Error('Invalid Google ID token signature.');
    err.status = 401;
    throw err;
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (!VALID_ISSUERS.has(payload.iss)) {
    const err = new Error('Invalid Google token issuer.');
    err.status = 401;
    throw err;
  }
  if (!configuredClientIds.includes(payload.aud)) {
    const err = new Error('Google token audience mismatch.');
    err.status = 401;
    throw err;
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSeconds) {
    const err = new Error('Google sign-in session expired. Please try again.');
    err.status = 401;
    throw err;
  }
  if (typeof payload.nbf === 'number' && payload.nbf > nowSeconds + 60) {
    const err = new Error('Google token is not valid yet.');
    err.status = 401;
    throw err;
  }
  if (!payload.sub || !payload.email || payload.email_verified !== true) {
    const err = new Error('Google account email must be verified.');
    err.status = 401;
    throw err;
  }

  return {
    googleId: payload.sub,
    email: String(payload.email).toLowerCase().trim(),
    name: String(payload.name || payload.given_name || payload.email.split('@')[0]).trim(),
    picture: payload.picture || null
  };
}

module.exports = {
  verifyGoogleIdToken
};
