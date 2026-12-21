import React, { useEffect, useRef, useState } from "react";

const GSI_SCRIPT_SRC = "https://accounts.google.com/gsi/client";
let gsiScriptPromise = null;

function loadGoogleScript() {
  if (typeof window === "undefined") return Promise.reject(new Error("Window unavailable"));
  if (window.google?.accounts?.id) return Promise.resolve();
  if (gsiScriptPromise) return gsiScriptPromise;

  gsiScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Google Sign-In")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = GSI_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Sign-In script"));
    document.head.appendChild(script);
  });

  return gsiScriptPromise;
}

/**
 * Official Google Identity Services Sign-In button.
 * Falls back to a visible button with a clear configuration notice if GOOGLE_CLIENT_ID is unset.
 */
export default function GoogleSignInButton({
  onCredential,
  onError,
  disabled = false,
  dividerPosition = "top",
}) {
  const clientId = String(
    import.meta.env.GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID || ""
  ).trim();
  const buttonContainerRef = useRef(null);
  const credentialHandlerRef = useRef(onCredential);
  const errorHandlerRef = useRef(onError);
  const [ready, setReady] = useState(false);

  credentialHandlerRef.current = onCredential;
  errorHandlerRef.current = onError;

  useEffect(() => {
    if (!clientId) return undefined;
    let active = true;

    loadGoogleScript()
      .then(() => {
        if (!active || !buttonContainerRef.current || !window.google?.accounts?.id) return;

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response?.credential) {
              credentialHandlerRef.current?.(response.credential);
            } else {
              errorHandlerRef.current?.("Google Sign-In did not return a credential.");
            }
          },
        });

        buttonContainerRef.current.innerHTML = "";
        const containerWidth = Math.min(Math.max(buttonContainerRef.current.offsetWidth || 320, 240), 400);
        window.google.accounts.id.renderButton(buttonContainerRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "pill",
          width: containerWidth,
        });
        setReady(true);
      })
      .catch((err) => {
        if (active) {
          errorHandlerRef.current?.(err.message || "Unable to load Google Sign-In.");
        }
      });

    return () => {
      active = false;
    };
  }, [clientId]);

  const divider = (
    <div className="relative flex items-center py-1">
      <div className="flex-grow border-t border-border" />
      <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-on-surface-muted font-label">
        or
      </span>
      <div className="flex-grow border-t border-border" />
    </div>
  );

  return (
    <div className="space-y-3">
      {dividerPosition === "top" && divider}

      {clientId ? (
        <div className={disabled ? "opacity-60 pointer-events-none" : ""}>
          <div ref={buttonContainerRef} className="w-full flex justify-center min-h-[42px]" />
          {!ready && (
            <div className="text-center text-[11px] text-on-surface-muted py-1">
              Loading Google Sign-In...
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            errorHandlerRef.current?.(
              "Google Sign-In is not configured (GOOGLE_CLIENT_ID is missing)."
            )
          }
          className="w-full py-2.5 px-4 rounded-full border border-border bg-white hover:bg-surface-muted text-secondary font-label text-xs font-semibold flex items-center justify-center gap-2.5 shadow-xs transition-colors cursor-pointer disabled:opacity-60"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>
      )}

      {dividerPosition === "bottom" && divider}
    </div>
  );
}
