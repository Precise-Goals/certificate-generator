import Choice from "./Choice";

export default function ExportBar({ who, where, format, templates, names, template, name, total, progress, error, onWho, onWhere, onFormat, onExport, onCancel }) {
  return (
    <section className="export" aria-label="Export">
      {progress ? (
        <>
          <p className="sentence">
            <label htmlFor="progress">Making {progress.done} of {progress.total}</label>
            <progress id="progress" value={progress.done} max={progress.total} />
          </p>
          <button type="button" className="text-button" onClick={onCancel}>Cancel export</button>
        </>
      ) : (
        <>
          <p className="sentence">
            Make{" "}
            {names.length > 1 ? (
              <Choice label="Which names" value={who} onChange={onWho}
                options={[["all", `all ${names.length} names`], ["one", name]]} />
            ) : (
              <strong>{name ?? "each name"}</strong>
            )}{" "}
            on{" "}
            {templates.length > 1 ? (
              <Choice label="Which templates" value={where} onChange={onWhere}
                options={[["one", template.name], ["all", `all ${templates.length} templates`]]} />
            ) : (
              <strong>{template?.name ?? "a template"}</strong>
            )}{" "}
            as{" "}
            <Choice label="Image format" value={format} onChange={onFormat} options={[["png", "PNG"], ["jpg", "JPG"]]} />
          </p>
          <button type="button" className="primary" onClick={onExport}>
            {total > 1 ? `Download ${total.toLocaleString()} images` : "Download image"}
          </button>
        </>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
