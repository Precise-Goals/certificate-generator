import { useEffect, useState } from "react";
import "../styles/docs.css";
import about from "./about";
import basics from "./basics";
import exporting from "./export";
import lettering from "./lettering";
import names from "./names";

const SECTIONS = [...basics, ...names, ...lettering, ...exporting, ...about];

export default function Docs() {
  const [current, setCurrent] = useState(SECTIONS[0][0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-20% 0px -70%" },
    );
    SECTIONS.forEach(([id]) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="docs" id="docs" aria-labelledby="docs-title">
      <h2 id="docs-title" data-lines>Documentation</h2>
      <nav aria-label="Documentation">
        {SECTIONS.map(([id, title]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>{title}</a>
        ))}
      </nav>
      <div className="docs-body">
        {SECTIONS.map(([id, title, body]) => (
          <article key={id} id={id}>
            <div data-reveal><h3>{title}</h3>{body}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
