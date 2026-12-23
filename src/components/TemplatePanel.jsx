import { LuCheck, LuPlus, LuTrash2, LuUpload } from "react-icons/lu";
import { starters } from "../lib/templates";

export default function TemplatePanel({ templates, activeId, error, onSelect, onRemove, onUpload, onAddStarter }) {
  return (
    <section aria-labelledby="templates-title">
      <h2 id="templates-title">Templates</h2>
      <label className="dropzone">
        <LuUpload aria-hidden="true" />
        <span>
          <strong>Upload templates</strong>
          <small>Choose or drop PNG, JPG, WebP or SVG images</small>
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            onUpload([...e.target.files]);
            e.target.value = ""; // lets the same file be picked again
          }}
        />
      </label>
      {error && <p className="error" role="alert">{error}</p>}

      {templates.length > 0 && (
        <ul className="template-list">
          {templates.map((template) => (
            <li key={template.id} className={template.id === activeId ? "active" : undefined}>
              <button
                type="button"
                className="template-pick"
                aria-pressed={template.id === activeId}
                onClick={() => onSelect(template.id)}
              >
                <img src={template.src} alt="" />
                <span>
                  {template.name}
                  <small>{template.width} × {template.height}</small>
                </span>
                {template.id === activeId && <LuCheck aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label={`Remove ${template.name}`}
                title={`Remove ${template.name}`}
                onClick={() => onRemove(template.id)}
              >
                <LuTrash2 aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>Add a starter</h3>
      <div className="starters">
        {starters.map((starter) => (
          <button key={starter.name} type="button" onClick={() => onAddStarter(starter)}>
            <img src={starter.src} alt="" />
            <span><LuPlus aria-hidden="true" />{starter.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
