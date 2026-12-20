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
 * Renders cleanly when VITE_GOOGLE_CLIENT_ID is configured.
 */
export default function GoogleSignInButton({
  onCredential,
  onError,
  disabled = false,
  dividerPosition = "top",
}) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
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

  if (!clientId) return null;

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

      <div className={disabled ? "opacity-60 pointer-events-none" : ""}>
        <div ref={buttonContainerRef} className="w-full flex justify-center min-h-[42px]" />
        {!ready && (
          <div className="text-center text-[11px] text-on-surface-muted py-1">
            Loading Google Sign-In...
          </div>
        )}
      </div>

      {dividerPosition === "bottom" && divider}
    </div>
  );
}
