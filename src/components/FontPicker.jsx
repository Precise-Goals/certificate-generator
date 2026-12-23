import { useDeferredValue, useEffect, useRef, useState } from "react";
import { LuSearch } from "react-icons/lu";
import { categories, closestVariant, fonts, loadFont } from "../lib/fonts";

const PAGE = 40;

function FontRow({ font, selected, onSelect }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const variant = closestVariant(font, 400, false);

  // Only fetch a font once its row scrolls into view.
  useEffect(() => {
    let live = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadFont({ family: font.family, ...closestVariant(font, 400, false) }, font.family)
        .then(() => live && setReady(true))
        .catch(() => {}); // the row stays readable in the interface font
    });
    observer.observe(ref.current);
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [font]);

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      style={ready ? { fontFamily: `"${font.family}"`, fontWeight: variant.weight, fontStyle: variant.italic ? "italic" : "normal" } : undefined}
      onClick={() => onSelect(font)}
    >
      {font.family}
    </button>
  );
}

export default function FontPicker({ family, onSelect }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const search = useDeferredValue(query.trim().toLowerCase());

  const matches = fonts.filter(
    (font) => (!category || font.category === category) && font.family.toLowerCase().includes(search),
  );

  return (
    <div className="font-picker">
      <div className="pair">
        <div>
          <label htmlFor="font-search">Search {fonts.length.toLocaleString()} fonts</label>
          <div className="search">
            <LuSearch aria-hidden="true" />
            <input
              id="font-search"
              type="search"
              value={query}
              autoComplete="off"
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
            />
          </div>
        </div>
        <div>
          <label htmlFor="font-category">Style</label>
          <select
            id="font-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setLimit(PAGE);
            }}
          >
            <option value="">All</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="font-list" role="group" aria-label="Fonts">
        {matches.slice(0, limit).map((font) => (
          <FontRow key={font.family} font={font} selected={font.family === family} onSelect={onSelect} />
        ))}
        {matches.length > limit && (
          <button type="button" className="more" onClick={() => setLimit(limit + PAGE)}>
            Show more of {matches.length.toLocaleString()} fonts
          </button>
        )}
        {matches.length === 0 && (
          <div className="no-match">
            <p>No fonts match this search.</p>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setQuery("");
                setCategory("");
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
