import { ToggleGroup } from "radix-ui";
import { useRef, useState } from "react";
import { LuAlignCenter, LuAlignLeft, LuAlignRight, LuChevronRight, LuItalic } from "react-icons/lu";
import { closestVariant, fontByFamily } from "../lib/fonts";
import Choice from "./Choice";
import FontDrawer, { FontName } from "./FontDrawer";
import NumberField from "./NumberField";
import Scale from "./Scale";

const WEIGHTS = {
  100: "Thin", 200: "Extra light", 300: "Light", 400: "Regular", 500: "Medium",
  600: "Semibold", 700: "Bold", 800: "Extra bold", 900: "Black",
};

export default function Lettering({ template, canCopy, onChange, onPreview, onCopyToAll }) {
  const [picking, setPicking] = useState(false);
  const headlineRef = useRef(null);
  const { style, width, height } = template;
  const font = fontByFamily.get(style.family);
  const weights = style.italic ? font.italic : font.upright;
  const hasBoth = font.italic.length > 0 && font.upright.length > 0;

  const closePicker = () => {
    onPreview(null);
    setPicking(false);
    requestAnimationFrame(() => headlineRef.current?.focus());
  };

  if (picking) {
    return (
      <FontDrawer
        family={style.family}
        onPreview={(next) => onPreview(next && { family: next.family, ...closestVariant(next, style.weight, style.italic) })}
        onSelect={(next) => {
          onChange({ family: next.family, ...closestVariant(next, style.weight, style.italic) });
          closePicker();
        }}
        onClose={closePicker}
      />
    );
  }

  return (
    <section className="lettering" aria-label="Lettering">
      <button type="button" ref={headlineRef} className="headline" aria-label={`Font: ${style.family}. Change font`} onClick={() => setPicking(true)}>
        <FontName font={font} />
        <small>Change font <LuChevronRight aria-hidden="true" /></small>
      </button>

      <div className="row">
        {weights.length > 1 ? (
          <Choice label="Weight" value={style.weight} options={weights.map((weight) => [weight, WEIGHTS[weight]])}
            onChange={(weight) => onChange({ weight: Number(weight) })} />
        ) : (
          <span className="only">{WEIGHTS[style.weight]} only</span>
        )}
        {hasBoth && (
          <button type="button" className="icon-button" aria-label="Italic" title="Italic" aria-pressed={style.italic}
            onClick={() => onChange(closestVariant(font, style.weight, !style.italic))}>
            <LuItalic aria-hidden="true" />
          </button>
        )}
        <ToggleGroup.Root type="single" className="align" aria-label="Alignment" value={style.align}
          onValueChange={(align) => align && onChange({ align })}>
          <ToggleGroup.Item value="left" className="icon-button" aria-label="Align left" title="Align left"><LuAlignLeft aria-hidden="true" /></ToggleGroup.Item>
          <ToggleGroup.Item value="center" className="icon-button" aria-label="Align center" title="Align center"><LuAlignCenter aria-hidden="true" /></ToggleGroup.Item>
          <ToggleGroup.Item value="right" className="icon-button" aria-label="Align right" title="Align right"><LuAlignRight aria-hidden="true" /></ToggleGroup.Item>
        </ToggleGroup.Root>
      </div>

      <Scale key={`size-${template.id}`} id="size" label="Size" unit="px" factor={width} value={style.size}
        min={0.01} max={0.2} step={0.001} ticks={38} home={template.originalSize} onChange={(size) => onChange({ size })} />
      <Scale key={`spacing-${template.id}`} id="spacing" label="Letter spacing" unit="%" factor={100} value={style.spacing}
        min={-0.1} max={0.6} step={0.01} ticks={35} home={0} onChange={(spacing) => onChange({ spacing })} />

      <div className="row">
        <span>Position</span>
        <span className="position">
          <NumberField label="Across, in pixels" unit="x" value={Math.round(style.x * width)} min={0} max={width}
            onChange={(x) => onChange({ x: x / width })} />
          <NumberField label="Down, in pixels" unit="y" value={Math.round(style.y * height)} min={0} max={height}
            onChange={(y) => onChange({ y: y / height })} />
        </span>
      </div>
      <label className="row ink">
        Ink
        <span>
          {style.color}
          <input type="color" value={style.color} onChange={(e) => onChange({ color: e.target.value })} />
        </span>
      </label>
      {canCopy && <button type="button" className="text-button" onClick={onCopyToAll}>Use on every template</button>}
    </section>
  );
}
