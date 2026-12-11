import React from "react";

/**
 * KanikaiStepIndicator — Visual progress bar for the 3 contribution stages.
 *
 * @param {object} props
 * @param {number} [props.currentStep=1] - 1: Scan & Pay, 2: Upload Proof, 3: Verification
 */
export default function KanikaiStepIndicator({ currentStep = 1 }) {
  const steps = [
    { num: 1, label: "Scan & Pay" },
    { num: 2, label: "Upload Proof" },
    { num: 3, label: "Verification" },
  ];

  return (
    <div className="bg-surface-card rounded-xl p-3 border border-border flex items-center justify-between text-xs font-label shadow-sm">
      {steps.map((step, idx) => {
        const isCurrent = currentStep === step.num;
        const isPassed = currentStep > step.num;

        return (
          <React.Fragment key={step.num}>
            <div
              className={`flex items-center gap-1.5 ${
                isCurrent
                  ? "text-primary font-bold"
                  : isPassed
                  ? "text-success font-semibold"
                  : "text-on-surface-muted"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                  isCurrent
                    ? "bg-primary text-white"
                    : isPassed
                    ? "bg-success text-white"
                    : "bg-surface-muted text-on-surface-muted"
                }`}
              >
                {step.num}
              </span>
              <span>{step.label}</span>
            </div>

            {idx < steps.length - 1 && (
              <span
                className={`w-8 h-[2px] ${
                  isPassed ? "bg-success" : isCurrent ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
