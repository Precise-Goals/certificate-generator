import { Popover } from "radix-ui";
import { useMemo, useState } from "react";
import { LuPipette } from "react-icons/lu";
import { hexToHsv, hsvToHex, mainColors, parseHex } from "../lib/color";

const INKS = [
  ["Carbon", "#141218"], ["Ivory", "#f7f1e1"], ["Gold leaf", "#c9a227"], ["Oxblood", "#7a1f2b"],
  ["Prussian", "#12355b"], ["Bottle", "#1f4d3a"], ["Sepia", "#6b4423"], ["Violet", "#5b2a9d"],
];
const clamp = (value) => Math.min(1, Math.max(0, value));

function Well({ color, label, current, onPick }) {
  return (
    <button type="button" className="well" aria-label={label} title={label} aria-pressed={current === color} onClick={() => onPick(color)}>
      <i style={{ "--ink": color }} />
    </button>
  );
}

/** Two sliders in one: strength across, light upwards. */
function Shade({ hsv, onChange }) {
  const move = (e) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    onChange({ ...hsv, s: clamp((e.clientX - box.left) / box.width), v: clamp(1 - (e.clientY - box.top) / box.height) });
  };
  return (
    <div className="shade" style={{ "--hue": hsv.h, "--s": hsv.s, "--v": hsv.v }} onPointerDown={move} onPointerMove={move}>
      <input type="range" aria-label="Color strength" min={0} max={100} value={Math.round(hsv.s * 100)}
        onChange={(e) => onChange({ ...hsv, s: e.target.value / 100 })} />
      <input type="range" aria-label="Brightness" min={0} max={100} value={Math.round(hsv.v * 100)}
        onChange={(e) => onChange({ ...hsv, v: e.target.value / 100 })} />
      <i style={{ background: hsvToHex(hsv) }} />
    </div>
  );
}

function Mixer({ color, image, onChange }) {
  // Kept separately from the hex, which forgets the hue at black, white and grey.
  const [hsv, setHsv] = useState(() => hexToHsv(color));
  const [draft, setDraft] = useState(null);
  const fromTemplate = useMemo(() => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 80, height: 56 });
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0, 80, 56);
    return mainColors(ctx.getImageData(0, 0, 80, 56).data, 6);
  }, [image]);

  const mix = (next) => {
    setHsv(next);
    onChange(hsvToHex(next));
  };
  const pick = (hex) => {
    setHsv(hexToHsv(hex));
    onChange(hex);
  };
  const commit = () => {
    const hex = draft !== null && parseHex(draft);
    if (hex) pick(hex);
    setDraft(null);
  };

  return (
    <>
      <div className="wells" role="group" aria-label="Classic inks">
        {INKS.map(([name, hex]) => <Well key={hex} color={hex} label={name} current={color} onPick={pick} />)}
      </div>
      <Shade hsv={hsv} onChange={mix} />
      <input className="hue" type="range" aria-label="Hue" min={0} max={359} value={Math.round(hsv.h)}
        onChange={(e) => mix({ ...hsv, h: Number(e.target.value) })} />
      <p className="note">From this template</p>
      <div className="wells" role="group" aria-label="Colors from this template">
        {fromTemplate.map((hex) => <Well key={hex} color={hex} label={hex} current={color} onPick={pick} />)}
      </div>
      <div className="ink-foot">
        <input type="text" aria-label="Hex color" spellCheck={false} value={draft ?? color}
          onFocus={(e) => e.target.select()} onChange={(e) => setDraft(e.target.value)} onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()} />
        {"EyeDropper" in window && (
          <button type="button" className="text-button"
            onClick={() => new window.EyeDropper().open().then(({ sRGBHex }) => pick(sRGBHex.toLowerCase()), () => {})}>
            <LuPipette aria-hidden="true" /> Pick from screen
          </button>
        )}
      </div>
    </>
  );
}

export default function InkPicker({ color, image, onChange }) {
  const name = INKS.find(([, hex]) => hex === color)?.[0] ?? color;
  return (
    <Popover.Root>
      <Popover.Trigger className="row ink" aria-label={`Ink: ${name}. Change ink`}>
        Ink
        <span>{name}<i className="drop" style={{ "--ink": color }} /></span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="menu ink-menu" side="top" align="end" sideOffset={4} collisionPadding={12} aria-label="Ink">
          <Mixer color={color} image={image} onChange={onChange} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
