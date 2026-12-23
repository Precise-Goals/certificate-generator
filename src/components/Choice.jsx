import { Select } from "radix-ui";
import { LuCheck, LuChevronDown } from "react-icons/lu";

/** An inline choice that reads as part of a line of text. `options` is [value, label][]. */
export default function Choice({ label, value, options, onChange }) {
  return (
    <Select.Root value={String(value)} onValueChange={onChange}>
      <Select.Trigger className="choice" aria-label={label}>
        <span><Select.Value /></span>
        <LuChevronDown aria-hidden="true" />
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="menu" position="popper" align="start" alignOffset={-18} sideOffset={6} collisionPadding={12}>
          <Select.Viewport>
            {options.map(([id, text]) => (
              <Select.Item key={id} value={String(id)} className="menu-item">
                <Select.ItemText>{text}</Select.ItemText>
                <Select.ItemIndicator><LuCheck aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
