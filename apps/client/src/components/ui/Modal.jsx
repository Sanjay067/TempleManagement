/**
 * Modal — Dialog overlay with backdrop, portal-rendered.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Whether the modal is visible
 * @param {function} [props.onClose] - Called when backdrop is clicked or close is triggered
 * @param {React.ReactNode} props.children - Modal body content
 * @param {string} [props.title] - Optional headline text
 * @param {string} [props.icon] - Material Symbol icon name shown in a circle above the title
 * @param {string} [props.iconColor='bg-primary/10 text-primary'] - Tailwind classes for icon circle
 */
import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { cn } from "@/utils/cn";
import MaterialIcon from "./MaterialIcon";

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  icon,
  iconColor = "bg-primary/10 text-primary",
}) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen || !onClose) return;
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface-card max-w-sm w-full rounded-2xl border border-border shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon circle */}
        {icon && (
          <div className="flex justify-center mb-4">
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center",
                iconColor
              )}
            >
              <MaterialIcon name={icon} className="text-3xl" />
            </div>
          </div>
        )}

        {/* Title */}
        {title && (
          <h2 className="font-heading text-xl text-secondary text-center mb-4">
            {title}
          </h2>
        )}

        {/* Content */}
        {children}
      </div>
    </div>,
    document.body
  );
}
