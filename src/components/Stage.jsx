import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuDownload } from "react-icons/lu";
import { loadFont } from "../lib/fonts";
import { drawCertificate } from "../lib/render";

const clamp = (value) => Math.min(1, Math.max(0, value));
const snap = (value) => (Math.abs(value - 0.5) < 0.008 ? 0.5 : clamp(value));
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export default function Stage({ template, names, index, onIndex, onMove, onDownload }) {
  const canvasRef = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [failedFont, setFailedFont] = useState(null);
  const text = names[index] ?? "Recipient Name";
  const { x, y, family } = template?.style ?? {};

  useEffect(() => {
    if (!template) return;
    let live = true; // a slow font must not repaint over newer settings
    const draw = () => live && canvasRef.current && drawCertificate(canvasRef.current, template, text);
    loadFont(template.style, text).then(
      () => {
        draw();
        if (live) setFailedFont(null);
      },
      () => {
        draw();
        if (live) setFailedFont(template.style.family);
      },
    );
    return () => {
      live = false;
    };
  }, [template, text]);

  if (!template) {
    return (
      <section className="stage" aria-label="Preview">
        <div className="empty">
          <h2>Add a template to begin</h2>
          <p>Upload your own certificate image, or pick a starter from the Templates panel.</p>
        </div>
      </section>
    );
  }

  const startDrag = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { pointerX: e.clientX, pointerY: e.clientY, x, y };
    setDragging(true);
  };
  const moveDrag = (e) => {
    if (!drag.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    onMove({
      x: snap(drag.current.x + (e.clientX - drag.current.pointerX) / box.width),
      y: snap(drag.current.y + (e.clientY - drag.current.pointerY) / box.height),
    });
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };
  const nudge = (e) => {
    const direction = ARROWS[e.key];
    if (!direction) return;
    e.preventDefault();
    const step = e.shiftKey ? 0.02 : 0.0025;
    onMove({ x: clamp(x + direction[0] * step), y: clamp(y + direction[1] * step) });
  };

  return (
    <section className="stage" aria-label="Preview">
      <div className="canvas-area">
        <div className="canvas-frame" style={{ "--ratio": template.width / template.height }}>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            role="img"
            aria-label={`${template.name} certificate for ${text}. Use the arrow keys to move the name.`}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={nudge}
          />
          {dragging && x === 0.5 && <i className="guide vertical" />}
          {dragging && y === 0.5 && <i className="guide horizontal" />}
        </div>
      </div>
      {failedFont === family && (
        <p className="error" role="alert">
          {family} did not load. Check your connection, then pick the font again.
        </p>
      )}
      <div className="stage-bar">
        <div className="pager">
          <button type="button" className="icon-button" aria-label="Previous name" title="Previous name"
            disabled={index === 0} onClick={() => onIndex(index - 1)}>
            <LuChevronLeft aria-hidden="true" />
          </button>
          <span aria-live="polite">{names.length ? `${index + 1} of ${names.length}` : "Sample name"}</span>
          <button type="button" className="icon-button" aria-label="Next name" title="Next name"
            disabled={index >= names.length - 1} onClick={() => onIndex(index + 1)}>
            <LuChevronRight aria-hidden="true" />
          </button>
        </div>
        <p className="note">Drag the name to place it</p>
        <button type="button" className="secondary" onClick={onDownload}>
          <LuDownload aria-hidden="true" /> Download this one
        </button>
      </div>
    </section>
  );
}
