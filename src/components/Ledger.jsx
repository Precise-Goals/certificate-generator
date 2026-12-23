import { useRef } from "react";
import { rosette } from "../lib/guilloche";

const mark = rosette(12, 12, 6.5, 3.5, 8, 3);

/** The names, written on ruled lines. It stays one real textarea, so pasting and undo just work. */
export default function Ledger({ value, names, index, error, inputRef, onChange, onIndex, onUpload }) {
  const gutterRef = useRef(null);
  const repeats = names.length - new Set(names).size;

  // Blank lines are not names, so they get no number.
  const numbers = [];
  let currentLine = -1;
  let count = 0;
  value.split("\n").forEach((line, i) => {
    if (line.trim()) {
      if (count === index) currentLine = i;
      numbers.push(++count);
    } else numbers.push("");
  });

  // Moving the caret to a line previews that name.
  const followCaret = (e) => {
    const above = e.target.value.slice(0, e.target.selectionStart).split("\n").slice(0, -1);
    const next = above.filter((line) => line.trim()).length;
    if (next < names.length && next !== index) onIndex(next);
  };

  return (
    <section className="ledger" aria-label="Names">
      <div className="ledger-head">
        <label htmlFor="names">Names</label>
        <label className="text-button file">
          Import a CSV
          <input
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/plain"
            onChange={(e) => {
              if (e.target.files[0]) onUpload(e.target.files[0]);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <div className="ledger-page">
        <div className="gutter" aria-hidden="true">
          <div ref={gutterRef}>
            {currentLine >= 0 && <svg viewBox="0 0 24 24" style={{ top: currentLine * 36 + 6 }}><path d={mark} /></svg>}
            <pre>{numbers.join("\n")}</pre>
          </div>
        </div>
        <textarea
          id="names"
          ref={inputRef}
          wrap="off"
          spellCheck={false}
          value={value}
          placeholder={"Write one name\nper line"}
          aria-invalid={error ? true : undefined}
          aria-describedby="names-note"
          onChange={(e) => onChange(e.target.value)}
          onSelect={followCaret}
          onScroll={(e) => {
            gutterRef.current.style.transform = `translateY(${-e.target.scrollTop}px)`;
            e.target.style.backgroundPositionY = `${-e.target.scrollTop}px`;
          }}
        />
      </div>
      <p id="names-note" className={error ? "error" : "note"} role={error ? "alert" : undefined}>
        {error ||
          (names.length === 0
            ? "Names stay on this device."
            : `${names.length} ${names.length === 1 ? "name" : "names"}${repeats ? `, ${repeats} repeated. Each gets its own file.` : ""}`)}
      </p>
    </section>
  );
}
