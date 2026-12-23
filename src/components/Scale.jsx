import NumberField from "./NumberField";

/** An engraved scale over a native range input. `ticks` divisions match real values. */
export default function Scale({ id, label, unit, factor, value, min, max, step, ticks, home, onChange }) {
  const shown = Math.round(value * factor);
  return (
    <div className="scale">
      <label htmlFor={id}>{label}</label>
      <NumberField label={`${label} value`} unit={unit} value={shown} min={min * factor} max={max * factor}
        onChange={(next) => onChange(next / factor)} />
      <div className="ruler" style={{ "--ticks": ticks, "--home": (home - min) / (max - min) }}>
        <input id={id} type="range" min={min} max={max} step={step} value={value}
          aria-valuetext={`${shown} ${unit}`} onChange={(e) => onChange(Number(e.target.value))} />
      </div>
    </div>
  );
}
