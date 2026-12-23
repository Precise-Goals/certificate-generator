import { LuCopy, LuItalic, LuAlignCenter, LuAlignRight, LuAlignLeft } from "react-icons/lu";
import { closestVariant, fontByFamily } from "../lib/fonts";
import FontPicker from "./FontPicker";

const WEIGHTS = {
  100: "Thin", 200: "Extra light", 300: "Light", 400: "Regular", 500: "Medium",
  600: "Semibold", 700: "Bold", 800: "Extra bold", 900: "Black",
};
const ALIGNMENTS = [
  ["left", "Align left", <LuAlignLeft aria-hidden="true" />],
  ["center", "Align center", <LuAlignCenter aria-hidden="true" />],
  ["right", "Align right", <LuAlignRight aria-hidden="true" />],
];

function Slider({ id, label, output, onChange, ...range }) {
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{output}</output>
      <input id={id} type="range" aria-valuetext={output} onChange={(e) => onChange(Number(e.target.value))} {...range} />
    </div>
  );
}

export default function LetteringPanel({ template, canCopy, onChange, onCopyToAll }) {
  const { style, width } = template;
  const font = fontByFamily.get(style.family);
  const weights = style.italic ? font.italic : font.upright;
  const percent = (value) => `${Math.round(value * 1000) / 10}%`;

  return (
    <section aria-labelledby="lettering-title">
      <h2 id="lettering-title">Lettering</h2>
      <p className="current-font">{style.family}</p>
      <FontPicker
        family={style.family}
        onSelect={(next) => onChange({ family: next.family, ...closestVariant(next, style.weight, style.italic) })}
      />

      <div className="pair">
        <div>
          <label htmlFor="weight">Weight</label>
          <select id="weight" value={style.weight} onChange={(e) => onChange({ weight: Number(e.target.value) })}>
            {weights.map((weight) => <option key={weight} value={weight}>{WEIGHTS[weight]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="color">Color</label>
          <div className="color">
            <input id="color" type="color" value={style.color} onChange={(e) => onChange({ color: e.target.value })} />
            <span>{style.color}</span>
          </div>
        </div>
      </div>

      <div className="toolbar">
        <div role="group" aria-label="Alignment">
          {ALIGNMENTS.map(([align, label, icon]) => (
            <button
              key={align}
              type="button"
              className="icon-button"
              aria-label={label}
              title={label}
              aria-pressed={style.align === align}
              onClick={() => onChange({ align })}
            >
              {icon}
            </button>
          ))}
        </div>
        {font.italic.length > 0 && font.upright.length > 0 ? (
          <button
            type="button"
            className="icon-button"
            aria-label="Italic"
            title="Italic"
            aria-pressed={style.italic}
            onClick={() => onChange(closestVariant(font, style.weight, !style.italic))}
          >
            <LuItalic aria-hidden="true" />
          </button>
        ) : (
          <span className="note">{font.italic.length ? "Italic only" : "No italic in this font"}</span>
        )}
      </div>

      <Slider id="size" label="Size" min={0.01} max={0.2} step={0.001} value={style.size}
        output={`${Math.round(style.size * width)} px`} onChange={(size) => onChange({ size })} />
      <Slider id="spacing" label="Letter spacing" min={-0.1} max={0.6} step={0.01} value={style.spacing}
        output={percent(style.spacing)} onChange={(spacing) => onChange({ spacing })} />
      <Slider id="x" label="Across" min={0} max={1} step={0.005} value={style.x}
        output={percent(style.x)} onChange={(x) => onChange({ x })} />
      <Slider id="y" label="Down" min={0} max={1} step={0.005} value={style.y}
        output={percent(style.y)} onChange={(y) => onChange({ y })} />

      {canCopy && (
        <button type="button" className="secondary" onClick={onCopyToAll}>
          <LuCopy aria-hidden="true" /> Use on every template
        </button>
      )}
    </section>
  );
}
