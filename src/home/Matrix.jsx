import { useState } from "react";
import { starters } from "../lib/templates";
import "./styles/matrix.css";

const PEOPLE = ["Ada", "Alan", "Grace", "Hedy"];
const MODES = [
  ["name", "By name", "One person, on every template.", (row) => row === 0],
  ["template", "By template", "Everyone, on one template.", (_, column) => column === 0],
  ["batch", "Full batch", "Everyone, on every template.", () => true],
];

/** Shows which certificates each kind of export makes. */
export default function Matrix() {
  const [mode, setMode] = useState("name");
  const [, , , includes] = MODES.find(([id]) => id === mode);
  return (
    <section className="matrix" aria-labelledby="matrix-title">
      <div>
        <h2 id="matrix-title" data-lines>Four names, three designs. Make a row, a column or all twelve.</h2>
        <div className="matrix-modes" data-reveal>
          {MODES.map(([id, label, detail]) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} onMouseEnter={() => setMode(id)}>
              <span>{label}</span>{detail}
            </button>
          ))}
        </div>
      </div>
      <div className="matrix-grid" data-reveal aria-hidden="true">
        {PEOPLE.flatMap((person, row) => starters.map((starter, column) => (
          <figure key={person + starter.name} className={includes(row, column) ? "on" : undefined} style={{ "--order": row + column }}>
            <img src={starter.src} alt="" />
            <figcaption style={{ color: starter.style.color }}>{person}</figcaption>
          </figure>
        )))}
      </div>
    </section>
  );
}
