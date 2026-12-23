import { LuDownload } from "react-icons/lu";

const count = (n, noun) => `${n.toLocaleString()} ${n === 1 ? noun : `${noun}s`}`;

export default function ExportPanel({ mode, format, templates, names, template, name, progress, error, onMode, onFormat, onExport, onCancel }) {
  const modes = [
    ["name", "By name", `${name ?? "One name"} on ${count(templates.length, "template")}`, name ? templates.length : 0],
    ["template", "By template", `${count(names.length, "name")} on ${template?.name ?? "one template"}`, template ? names.length : 0],
    ["batch", "Full batch", `${count(names.length, "name")} × ${count(templates.length, "template")}`, names.length * templates.length],
  ];
  const total = modes.find(([id]) => id === mode)[3];

  return (
    <section aria-labelledby="export-title" className="export">
      <h2 id="export-title">Export</h2>
      <fieldset className="modes">
        <legend>What to make</legend>
        {modes.map(([id, label, detail]) => (
          <label key={id}>
            <input type="radio" name="mode" checked={mode === id} onChange={() => onMode(id)} />
            <span>{label}<small>{detail}</small></span>
          </label>
        ))}
      </fieldset>
      <div className="export-actions">
        <fieldset className="formats">
          <legend>Format</legend>
          {["png", "jpg"].map((id) => (
            <label key={id}>
              <input type="radio" name="format" checked={format === id} onChange={() => onFormat(id)} />
              <span>{id.toUpperCase()}</span>
            </label>
          ))}
        </fieldset>
        {progress ? (
          <div className="progress">
            <label htmlFor="progress">Making {progress.done} of {progress.total}</label>
            <progress id="progress" value={progress.done} max={progress.total} />
            <button type="button" className="secondary" onClick={onCancel}>Cancel export</button>
          </div>
        ) : (
          <button type="button" className="primary" onClick={onExport}>
            <LuDownload aria-hidden="true" />
            {total ? `Download ${count(total, "image")}` : "Download images"}
          </button>
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
