import { useEffect } from "react";
import { fontByFamily, fonts, loadFont } from "../lib/fonts";
import "./styles/specimen.css";

// Family and size in vw, since typefaces set the same word at very different widths.
const SPECIMENS = [["Pinyon Script", 20], ["Bodoni Moda", 17], ["Rubik Mono One", 9.5], ["UnifrakturCook", 19], ["Monsieur La Doulaise", 15], ["Big Shoulders Display", 24], ["Cinzel Decorative", 11.5]]
  .map(([family, size]) => ({ ...fontByFamily.get(family), size })).filter((font) => font.upright);

/** One word, set in a new typeface as the page scrolls. `progress` runs from 0 to 1. */
export default function Specimen({ progress }) {
  useEffect(() => {
    SPECIMENS.forEach((font) => loadFont({ family: font.family, weight: font.upright[0], italic: false }, "Everyone").catch(() => {}));
  }, []);

  const font = SPECIMENS[Math.min(SPECIMENS.length - 1, Math.floor(progress * SPECIMENS.length))];
  const styles = font.upright.length + font.italic.length;

  return (
    <section className="specimen" aria-labelledby="specimen-title">
      <div className="specimen-pin">
        <h2 id="specimen-title">{fonts.length.toLocaleString()} typefaces to sign it in</h2>
        <p key={font.family} className="specimen-word" aria-hidden="true"
          style={{ fontFamily: `"${font.family}"`, fontWeight: font.upright[0], fontSize: `${font.size}vw` }}>Everyone</p>
        <p className="specimen-note">
          <span>{font.family}</span><span>{font.category}</span><span>{styles} {styles === 1 ? "style" : "styles"}</span>
        </p>
      </div>
    </section>
  );
}
