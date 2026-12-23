import catalogue from "../data/google-fonts.json" with { type: "json" };

const weights = (digits) => [...digits].map((d) => Number(d) * 100);

/** Every Google Fonts family, most popular first. */
export const fonts = catalogue.map((entry) => {
  const [family, category, upright, italic] = entry.split("|");
  return { family, category, upright: weights(upright), italic: weights(italic) };
});
export const fontByFamily = new Map(fonts.map((font) => [font.family, font]));
export const categories = [...new Set(fonts.map((font) => font.category))].sort();

/** The closest style a family really has, so the browser never fakes bold or italic. */
export function closestVariant(font, weight, italic) {
  const useItalic = !font.upright.length || (italic && font.italic.length > 0);
  const available = useItalic ? font.italic : font.upright;
  const closest = available.reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a));
  return { weight: closest, italic: useItalic };
}

export const fontString = ({ family, weight, italic }, px) =>
  `${italic ? "italic" : "normal"} ${weight} ${px}px "${family}"`;

const stylesheets = new Map();

function loadStylesheet(href) {
  if (!stylesheets.has(href)) {
    stylesheets.set(href, new Promise((resolve, reject) => {
      const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href });
      link.onload = resolve;
      link.onerror = () => {
        link.remove();
        stylesheets.delete(href); // lets the next attempt retry
        reject(new Error("Font stylesheet failed to load"));
      };
      document.head.append(link);
    }));
  }
  return stylesheets.get(href);
}

/** Resolves once the font can draw `text`. Rejects if Google Fonts is unreachable. */
export async function loadFont(style, text) {
  const family = encodeURIComponent(style.family).replace(/%20/g, "+");
  await loadStylesheet(
    `https://fonts.googleapis.com/css2?family=${family}:ital,wght@${style.italic ? 1 : 0},${style.weight}&display=swap`,
  );
  await document.fonts.load(fontString(style, 16), text);
}
