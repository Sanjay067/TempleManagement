import React from "react";

/**
 * AmountSelector — Currency amount input with quick-select denomination chips.
 *
 * @param {object} props
 * @param {number|string} props.amount - Current selected or entered amount
 * @param {function} props.onChange - Handler called with new numeric amount
 * @param {Array<number>} [props.quickAmounts=[501, 1001, 2500, 5000]]
 */
export default function AmountSelector({
  amount,
  onChange,
  quickAmounts = [501, 1001, 2500, 5000],
}) {
  const currentNum = Number(amount);

  return (
    <div
      data-component-id="input-field-amount"
      className="bg-surface-card rounded-2xl border border-border p-4 shadow-sm space-y-3"
    >
      <label
        htmlFor="amount-input"
        className="block font-label text-label-md font-bold text-secondary text-sm"
      >
        Select or Enter Contribution Amount (₹)
      </label>

      {/* Main Input */}
      <div className="relative rounded-xl border-2 border-primary/40 focus-within:border-primary bg-white flex items-center shadow-inner overflow-hidden">
        <span className="pl-4 text-2xl font-headline font-bold text-primary select-none">
          ₹
        </span>
        <input
          id="amount-input"
          type="number"
          min="1"
          step="1"
          value={amount}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter amount"
          className="w-full pl-2 pr-4 py-2.5 text-xl font-bold font-mono text-secondary focus:outline-none border-none focus:ring-0"
        />
      </div>

      {/* Quick Amount Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {quickAmounts.map((val) => {
          const isSelected = currentNum === val;

          return (
            <button
              key={val}
              type="button"
              onClick={() => onChange(val)}
              className={`py-2 rounded-xl text-xs font-label font-semibold text-center transition-all cursor-pointer ${
                isSelected
                  ? "border-2 border-primary bg-primary/10 text-primary font-bold shadow-sm"
                  : "border border-border bg-surface-muted hover:border-primary text-secondary"
              }`}
            >
              ₹{val.toLocaleString("en-IN")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
