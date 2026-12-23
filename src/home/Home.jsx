import { useCallback, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import Creator from "./Creator";
import Docs from "./docs/Docs";
import Film from "./Film";
import Matrix from "./Matrix";
import Specimen from "./Specimen";
import { useMotion } from "./useMotion";
import "./styles/home.css";

export default function Home() {
  const root = useRef(null);
  // Motion plays for everyone by default, so anyone it bothers needs this switch.
  const [playing, setPlaying] = useState(() => localStorage.getItem("cerit-motion") !== "off");
  const [specimen, setSpecimen] = useState(0);
  const [flat, setFlat] = useState(false);
  const onNoWebGL = useCallback(() => setFlat(true), []);
  useMotion({ root, playing, onSpecimen: setSpecimen, onNoWebGL });

  return (
    <div ref={root}>
      <a className="skip" href="#docs">Skip to the documentation</a>
      <header className="home-bar">
        <a className="wordmark" href="/">Cerit</a>
        <button
          type="button"
          className="motion"
          onClick={() => {
            localStorage.setItem("cerit-motion", playing ? "off" : "on");
            setPlaying(!playing);
          }}
        >
          {playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
          <span>{playing ? "Pause motion" : "Play motion"}</span>
        </button>
        <a className="bar-link" href="#docs">Docs</a>
        <a className="cta small" href="/design">Open the studio</a>
      </header>

      <main>
        <Film flat={flat} />
        <Specimen progress={specimen} />
        <Matrix />
        <Docs />
      </main>

      <Creator />
    </div>
  );
}
