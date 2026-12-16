/**
 * Automated Verification Suite for Admin API Server (apps/admin-server)
 * Sree Bathira Kaali Amman Kovil
 *
 * Runs fully in-memory without TCP socket binding or live DB dependency.
 */

process.env.NODE_ENV = 'test';

const assert = require('assert');
const { EventEmitter } = require('events');
const jwt = require('jsonwebtoken');
const app = require('../src/app');
const env = require('../src/config/env');
const { adminAuthMiddleware } = require('../src/middlewares/auth.middleware');
const storageService = require('../src/services/storage.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../packages/contracts');
}
const { ErrorCode } = contracts;

function dispatchRequest(expressApp, { method = 'GET', url = '/', body = {}, headers = {} }) {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = method.toUpperCase();
    req.url = url;
    req.originalUrl = url;
    req.headers = Object.fromEntries(
      Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
    );
    if (!req.headers['content-type']) {
      req.headers['content-type'] = 'application/json';
    }
    req.body = body;

    let statusCode = 200;
    const responseHeaders = {};
    let resolved = false;

    const res = new EventEmitter();
    res.statusCode = 200;
    res.status = function (code) {
      statusCode = code;
      this.statusCode = code;
      return this;
    };
    res.setHeader = function (k, v) {
      responseHeaders[k.toLowerCase()] = v;
    };
    res.getHeader = function (k) {
      return responseHeaders[k.toLowerCase()];
    };
    res.removeHeader = function (k) {
      delete responseHeaders[k.toLowerCase()];
    };
    res.getHeaders = function () {
      return { ...responseHeaders };
    };
    res.json = function (data) {
      if (!resolved) {
        resolved = true;
        resolve({ status: this.statusCode, headers: responseHeaders, body: data });
      }
      return this;
    };
    res.send = function (data) {
      if (!resolved) {
        resolved = true;
        resolve({ status: this.statusCode, headers: responseHeaders, body: data });
      }
      return this;
    };
    res.end = function (data) {
      if (!resolved) {
        resolved = true;
        resolve({ status: this.statusCode, headers: responseHeaders, body: data });
      }
    };

    expressApp(req, res);
  });
}

async function runTests() {
  console.log('----------------------------------------------------');
  console.log('Running admin-server Security & Route Verification');
  console.log('----------------------------------------------------\n');

  let passed = 0;
  let failed = 0;

  async function asyncTest(name, fn) {
    try {
      await fn();
      console.log(`  \u2713 ${name}`);
      passed++;
    } catch (err) {
      console.error(`  \u2717 ${name}`);
      console.error('   ', err.message || err);
      failed++;
    }
  }

  await asyncTest('GET /health returns 200 with Sree Bathira Kaali Amman Kovil identity', async () => {
    const res = await dispatchRequest(app, { method: 'GET', url: '/health' });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(res.body.data.service, 'admin-server');
    assert.strictEqual(res.body.data.temple, 'Sree Bathira Kaali Amman Kovil');
  });

  await asyncTest('GET /unknown-route returns 404 with ErrorCode.NOT_FOUND', async () => {
    const res = await dispatchRequest(app, { method: 'GET', url: '/api/v1/admin/unknown' });
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.error.code, ErrorCode.NOT_FOUND);
  });

  await asyncTest('POST /api/v1/admin/auth/login returns 400 VALIDATION_ERROR on empty body', async () => {
    const res = await dispatchRequest(app, {
      method: 'POST',
      url: '/api/v1/admin/auth/login',
      body: {}
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.error.code, ErrorCode.VALIDATION_ERROR);
  });

  await asyncTest('adminAuthMiddleware rejects legacy static backdoor token', async () => {
    const res = await dispatchRequest(app, {
      method: 'GET',
      url: '/api/v1/admin/dashboard/stats',
      headers: { authorization: 'Bearer temple_jwt_admin_session_valid' }
    });
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.error.code, ErrorCode.UNAUTHORIZED);
  });

  await asyncTest('adminAuthMiddleware rejects token without ADMIN scope', async () => {
    const nonAdminToken = jwt.sign(
      { _id: '507f1f77bcf86cd799439011', email: 'member@example.com' },
      env.ADMIN_JWT_SECRET
    );
    const res = await dispatchRequest(app, {
      method: 'GET',
      url: '/api/v1/admin/members',
      headers: { authorization: `Bearer ${nonAdminToken}` }
    });
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.error.code, ErrorCode.UNAUTHORIZED);
  });

  await asyncTest('adminAuthMiddleware rejects token signed with wrong secret', async () => {
    const wrongSecretToken = jwt.sign(
      { _id: '507f1f77bcf86cd799439011', email: 'admin@bathirakaali.org', scope: 'ADMIN' },
      'wrong_member_secret'
    );
    const res = await dispatchRequest(app, {
      method: 'GET',
      url: '/api/v1/admin/contributions',
      headers: { authorization: `Bearer ${wrongSecretToken}` }
    });
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.error.code, ErrorCode.UNAUTHORIZED);
  });

  await asyncTest('adminAuthMiddleware accepts valid ADMIN-scoped JWT signed with ADMIN_JWT_SECRET', async () => {
    const validToken = jwt.sign(
      { _id: '507f1f77bcf86cd799439011', email: 'admin@bathirakaali.org', scope: 'ADMIN' },
      env.ADMIN_JWT_SECRET
    );
    let nextCalled = false;
    const req = { headers: { authorization: `Bearer ${validToken}` } };
    const res = { status: () => ({ json: () => {} }) };
    adminAuthMiddleware(req, res, () => {
      nextCalled = true;
    });
    assert.strictEqual(nextCalled, true);
    assert.strictEqual(req.admin._id, '507f1f77bcf86cd799439011');
    assert.strictEqual(req.admin.scope, 'ADMIN');
  });

  await asyncTest('Protected admin endpoints reject unauthenticated requests with 401', async () => {
    const routes = [
      '/api/v1/admin/auth/me',
      '/api/v1/admin/dashboard/stats',
      '/api/v1/admin/events',
      '/api/v1/admin/contributions',
      '/api/v1/admin/members',
      '/api/v1/admin/notifications',
      '/api/v1/admin/darshan-settings'
    ];
    for (const url of routes) {
      const res = await dispatchRequest(app, { method: 'GET', url });
      assert.strictEqual(res.status, 401, `Expected 401 for ${url}, got ${res.status}`);
      assert.strictEqual(res.body.error.code, ErrorCode.UNAUTHORIZED);
    }
  });

  await asyncTest('POST /api/v1/admin/auth/forgot-password rejects empty email with 400', async () => {
    const res = await dispatchRequest(app, {
      method: 'POST',
      url: '/api/v1/admin/auth/forgot-password',
      body: { email: '' }
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error.code, ErrorCode.VALIDATION_ERROR);
  });

  await asyncTest('POST /api/v1/admin/auth/reset-password rejects short password or missing token with 400', async () => {
    const res = await dispatchRequest(app, {
      method: 'POST',
      url: '/api/v1/admin/auth/reset-password',
      body: { token: 'abc', newPassword: 'short' }
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error.code, ErrorCode.VALIDATION_ERROR);
  });

  await asyncTest('POST /api/v1/admin/events/upload rejects unauthenticated requests with 401', async () => {
    const res = await dispatchRequest(app, {
      method: 'POST',
      url: '/api/v1/admin/events/upload',
      body: {}
    });
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.error.code, ErrorCode.UNAUTHORIZED);
  });

  await asyncTest('Admin StorageService uploads event banner buffer in fallback/local mode and deletes cleanly', async () => {
    const sampleBuffer = Buffer.from('mock-event-banner-content-2026', 'utf-8');
    const result = await storageService.uploadFile({
      buffer: sampleBuffer,
      originalname: 'kumbhabhishekam.jpg',
      folder: 'temple/events/banners'
    });
    assert(result.secure_url.includes('/uploads/events/'));
    assert.strictEqual(result.provider, 'local');
    await storageService.deleteFile(result.public_id);
  });

  await asyncTest('GET /health sets Helmet security headers', async () => {
    const res = await dispatchRequest(app, { method: 'GET', url: '/health' });
    assert.strictEqual(res.status, 200);
    assert(res.headers['x-content-type-options'] === 'nosniff', 'Helmet X-Content-Type-Options expected');
  });

  await asyncTest('OPTIONS preflight returns CORS allow headers for configured ADMIN_URL', async () => {
    const allowedOrigin = (env.ADMIN_URL || 'http://localhost:3001').split(',')[0].trim().replace(/\/+$/, '');
    const res = await dispatchRequest(app, {
      method: 'OPTIONS',
      url: '/api/v1/admin/auth/login',
      headers: {
        origin: allowedOrigin,
        'access-control-request-method': 'POST',
        'access-control-request-headers': 'content-type,authorization'
      }
    });
    assert.strictEqual(res.status, 204);
    assert.strictEqual(res.headers['access-control-allow-origin'], allowedOrigin);
  });

  console.log('\n====================================================');
  console.log(`Admin Server Test Results: ${passed} passed, ${failed} failed`);
  console.log('====================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Admin test suite failed unexpectedly:', err);
  process.exit(1);
});
