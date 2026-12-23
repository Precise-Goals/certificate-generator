import { LuArrowUpRight } from "react-icons/lu";
import { rosette } from "../lib/guilloche";
import "./styles/creator.css";

const signature = Array.from({ length: 9 }, (_, i) => rosette(500, 500, 250 + i * 24, 120, 9 + (i % 3), 2, 260));


export default function Creator() {
  return (
    <footer className="creator">
      <svg className="signature-art" viewBox="0 0 1000 1000" aria-hidden="true">
        {signature.map((d) => <path key={d.slice(0, 24)} d={d} pathLength="1" />)}
      </svg>
      <p data-reveal>Designed and built by</p>
      <h2 data-lines>Sarthak Tulsidas Patil</h2>
      <ul data-reveal>
        <li><a href="https://github.com/Precise-Goals" target="_blank" rel="noopener noreferrer">github.com/Precise-Goals<LuArrowUpRight aria-hidden="true" /></a></li>
        <li><a href="https://sarthakpatil.vercel.app" target="_blank" rel="noopener noreferrer">sarthakpatil.vercel.app<LuArrowUpRight aria-hidden="true" /></a></li>
      </ul>
    </footer>
  );
}
