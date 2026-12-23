import { useDeferredValue, useEffect, useRef, useState } from "react";
import { LuSearch, LuX } from "react-icons/lu";
import { categories, closestVariant, fonts, loadFont } from "../lib/fonts";
import Choice from "./Choice";

const PAGE = 40;

/** The font's name in its own typeface, fetched once it scrolls into view. */
export function FontName({ font }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(null);
  const variant = closestVariant(font, 400, false);

  useEffect(() => {
    let live = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadFont({ family: font.family, ...closestVariant(font, 400, false) }, font.family)
        .then(() => live && setReady(font.family))
        .catch(() => {}); // the name stays readable in the interface font
    });
    observer.observe(ref.current);
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [font]);

  const style = ready === font.family
    ? { fontFamily: `"${font.family}"`, fontWeight: variant.weight, fontStyle: variant.italic ? "italic" : "normal" }
    : undefined;
  return <span ref={ref} style={style}>{font.family}</span>;
}

/** Takes over the inspector, so the certificate stays in view while fonts are tried on it. */
export default function FontDrawer({ family, onPreview, onSelect, onClose }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const search = useDeferredValue(query.trim().toLowerCase());

  const matches = fonts.filter(
    (font) => (category === "all" || font.category === category) && font.family.toLowerCase().includes(search),
  );

  return (
    <div
      className="font-picker"
      onKeyDown={(e) => e.key === "Escape" && !e.defaultPrevented && onClose()}
      onMouseLeave={() => onPreview(null)}
    >
      <div className="font-search">
        <LuSearch aria-hidden="true" />
        <input
          type="search"
          autoFocus
          autoComplete="off"
          aria-label="Search fonts"
          placeholder={`Search ${fonts.length.toLocaleString()} fonts`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
        />
        <button type="button" className="icon-button" aria-label="Close fonts" title="Close fonts" onClick={onClose}>
          <LuX aria-hidden="true" />
        </button>
      </div>
      <div className="font-filter">
        <Choice
          label="Kind of font"
          value={category}
          options={[["all", "All kinds"], ...categories.map((name) => [name, name])]}
          onChange={(next) => {
            setCategory(next);
            setLimit(PAGE);
          }}
        />
        <span className="note">{matches.length.toLocaleString()} fonts</span>
      </div>
      <div className="font-list" role="group" aria-label="Fonts">
        {matches.slice(0, limit).map((font) => (
          <button
            key={font.family}
            type="button"
            aria-pressed={font.family === family}
            onMouseEnter={() => onPreview(font)}
            onFocus={() => onPreview(font)}
            onClick={() => onSelect(font)}
          >
            <FontName font={font} />
          </button>
        ))}
        {matches.length > limit && (
          <button type="button" className="more" onClick={() => setLimit(limit + PAGE)}>Show more fonts</button>
        )}
        {matches.length === 0 && (
          <div className="no-match">
            <p>No fonts match this search.</p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Show all fonts
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
