import { useState } from "react";

/** A typed value. It applies on Enter or blur, so half-typed numbers never move the design. */
export default function NumberField({ label, unit, value, min, max, onChange }) {
  const [draft, setDraft] = useState(null);
  const commit = () => {
    const next = Number(draft);
    if (draft?.trim() && Number.isFinite(next)) onChange(Math.min(max, Math.max(min, next)));
    setDraft(null);
  };
  return (
    <span className="number">
      <input
        type="text"
        inputMode="decimal"
        aria-label={label}
        value={draft ?? value}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
      {unit}
    </span>
  );
}
