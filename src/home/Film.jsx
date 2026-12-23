import { starters } from "../lib/templates";
import "./styles/film.css";

/** Pinned while the page scrolls through its four acts. `flat` swaps the 3D for a picture. */
export default function Film({ flat }) {
  return (
    <section className="film" aria-label="What Cerit does">
      <div className="film-pin">
        <div className="film-stage" aria-hidden="true">{flat && <img src={starters[0].src} alt="" />}</div>
        <div className="caption">
          <h1><i><span>One certificate.</span></i> <i><span>Everyone’s name</span></i> <i><span>on it.</span></i></h1>
          <p className="intro">Cerit prints a whole list of names onto your certificate design, right in your browser.</p>
          <a className="cta intro" href="/design">Open the studio</a>
        </div>
        <div className="caption">
          <h2>Place the name once.</h2>
          <p>Drag it where it belongs. Every certificate follows, and long names shrink to fit.</p>
        </div>
        <div className="caption">
          <h2>Paste the whole list.</h2>
          <p>Type the names or import a CSV. Two people called Ada still get a certificate each.</p>
        </div>
        <div className="caption">
          <h2>Take them all.</h2>
          <p>Every certificate in one download, with a folder for each design.</p>
          <a className="cta" href="/design">Open the studio</a>
        </div>
      </div>
    </section>
  );
}
