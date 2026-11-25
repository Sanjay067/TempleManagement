/**
 * InputField — Form input component with label, prefix, and error states.
 *
 * @param {object} props
 * @param {string} [props.label] - Label text above the input
 * @param {string} [props.type='text'] - HTML input type
 * @param {string} [props.prefix] - Prefix string displayed inside the input (e.g. "₹")
 * @param {string} [props.error] - Error message (triggers error styling)
 * @param {string} [props.helpText] - Help text shown below the input
 * @param {string} [props.className] - Additional CSS classes on the wrapper
 * @param {React.Ref} ref - Forwarded ref to the input element
 */
import React from "react";
import { cn } from "@/utils/cn";

const InputField = React.forwardRef(function InputField(
  { label, type = "text", prefix, error, helpText, className, ...rest },
  ref
) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {/* Label */}
      {label && (
        <label className="block font-label text-label-md font-bold text-secondary">
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div
        className={cn(
          "flex items-center rounded-xl border-2 bg-white transition-colors duration-150",
          error
            ? "border-error focus-within:border-error"
            : "border-border focus-within:border-primary"
        )}
      >
        {/* Prefix */}
        {prefix && (
          <span className="pl-3 text-on-surface-muted font-semibold select-none">
            {prefix}
          </span>
        )}

        {/* Input */}
        <input
          ref={ref}
          type={type}
          className={cn(
            "w-full bg-transparent px-3 py-2.5 text-on-surface font-body outline-none placeholder:text-on-surface-muted/50",
            prefix && "pl-1"
          )}
          {...rest}
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="text-xs text-error font-body flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">error</span>
          {error}
        </p>
      )}

      {/* Help text */}
      {!error && helpText && (
        <p className="text-xs text-on-surface-muted font-body">{helpText}</p>
      )}
    </div>
  );
});

InputField.displayName = "InputField";

export default InputField;
