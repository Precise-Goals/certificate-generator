import { Popover } from "radix-ui";
import { LuPlus, LuX } from "react-icons/lu";
import { starters } from "../lib/templates";

export default function Filmstrip({ templates, activeId, error, onSelect, onRemove, onUpload, onAddStarter }) {
  return (
    <section className="filmstrip" aria-label="Templates">
      <ul>
        {templates.map((template) => {
          const active = template.id === activeId;
          return (
            <li key={template.id} className={active ? "active" : undefined}>
              <button type="button" className="thumb" aria-pressed={active} onClick={() => onSelect(template.id)}>
                <img src={template.src} alt="" />
                <span>{template.name}</span>
              </button>
              {active && (
                <button type="button" className="remove" aria-label={`Remove ${template.name}`} title={`Remove ${template.name}`}
                  onClick={() => onRemove(template.id)}>
                  <LuX aria-hidden="true" />
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <div className="add">
        <label className="text-button file">
          <LuPlus aria-hidden="true" /> Upload template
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
        <Popover.Root>
          <Popover.Trigger className="text-button">Browse starters</Popover.Trigger>
          <Popover.Portal>
            <Popover.Content className="menu starters" side="top" sideOffset={8} collisionPadding={12} aria-label="Starter templates">
              {starters.map((starter) => (
                <Popover.Close key={starter.name} onClick={() => onAddStarter(starter)}>
                  <img src={starter.src} alt="" />
                  {starter.name}
                </Popover.Close>
              ))}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
