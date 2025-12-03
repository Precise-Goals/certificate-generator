/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Link, Router } from "react-router";

function App() {
  const [templateDataUrl, setTemplateDataUrl] = useState(null);
  const [, setTemplateSize] = useState({ width: 0, height: 0 });

  const [names, setNames] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [fontFamily, setFontFamily] = useState("Georgia");
  const [fontSize, setFontSize] = useState(48);
  const [color, setColor] = useState("#111111");
  const [align, setAlign] = useState("center");
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 }); // relative (0..1)

  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef(null);
  const templateInputRef = useRef(null);
  const csvInputRef = useRef(null);

  useEffect(() => {
    // load Google fonts optionally
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Roboto:wght@400;700&display=swap";
    document.head.appendChild(link);

    // load JSZip from CDN for zipping
    if (!window.JSZip) {
      const s = document.createElement("script");
      s.src =
        "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    renderPreview();
  }, [
    templateDataUrl,
    names,
    currentIndex,
    fontFamily,
    fontSize,
    color,
    align,
    pos,
  ]);

  function renderPreview() {
    const canvas = canvasRef.current;
    if (!canvas || !templateDataUrl) return;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = templateDataUrl;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      if (names && names.length > 0) {
        const text = names[currentIndex] || "";
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = "middle";
        ctx.font = `${fontSize}px ${fontFamily}`;

        const x = pos.x * canvas.width;
        const y = pos.y * canvas.height;
        ctx.fillText(text, x, y);
      }
    };
  }

  function handleTemplateUpload(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = ev.target.result;
      const img = new Image();
      img.onload = () => {
        setTemplateSize({ width: img.width, height: img.height });
        setPos({ x: 0.5, y: 0.5 });
      };
      img.src = data;
      setTemplateDataUrl(data);
    };
    reader.readAsDataURL(f);
  }

  function parseCSV(text) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed = lines
      .map((line) => {
        const cols = line.split(",").map((c) => c.trim());
        return cols[0];
      })
      .filter(Boolean);
    return parsed;
  }

  function handleCSVUpload(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const namesList = parseCSV(String(ev.target.result));
      setNames(namesList);
      setCurrentIndex(0);
    };
    reader.readAsText(f);
  }

  async function downloadCurrent() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    const name = names[currentIndex] || "certificate";
    link.download = `${sanitizeFilename(name)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function sanitizeFilename(name) {
    return name.replace(/[^a-z0-9._-]/gi, "_");
  }

  async function downloadAllZip() {
    if (!window.JSZip) {
      alert("JSZip not loaded yet. Wait a moment and try again.");
      return;
    }
    if (!templateDataUrl) {
      alert("Please upload a template PNG/JPG first.");
      return;
    }
    if (!names || names.length === 0) {
      alert("No names available. Upload a CSV with names.");
      return;
    }

    setIsGenerating(true);
    const zip = new window.JSZip();
    const folder = zip.folder("certificates");

    const img = new Image();
    img.src = templateDataUrl;
    await new Promise((res) => (img.onload = res));

    const off = document.createElement("canvas");
    const ctx = off.getContext("2d");
    off.width = img.width;
    off.height = img.height;

    for (let i = 0; i < names.length; i++) {
      ctx.clearRect(0, 0, off.width, off.height);
      ctx.drawImage(img, 0, 0);
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.font = `${fontSize}px ${fontFamily}`;
      const x = pos.x * off.width;
      const y = pos.y * off.height;
      ctx.fillText(names[i], x, y);

      const blob = await new Promise((res) => off.toBlob(res, "image/png"));
      folder.file(`${sanitizeFilename(names[i])}.png`, blob);
    }

    const content = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(content);
    link.download = "certificates.zip";
    link.click();
    setIsGenerating(false);
  }

  function handlePosChange(axis, value) {
    setPos((p) => ({ ...p, [axis]: Number(value) }));
  }

  return (
    <BrowserRouter>
      <div className="app-root">
        <header className="app-header">
          <h1 className="title">Certificate Generator</h1>
          <p className="subtitle">
            Upload a PNG/JPG template and a CSV of names.
          </p>
        </header>

        <div className="container">
          <div className="controls">
            <label className="control-label">Template (PNG/JPG)</label>
            <input
              ref={templateInputRef}
              type="file"
              accept="image/*"
              onChange={handleTemplateUpload}
            />

            <label className="control-label">
              Names CSV (one name per line or first column)
            </label>
            <input
              ref={csvInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCSVUpload}
            />

            <label className="control-label">Font Family</label>
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
            >
              <option>Georgia</option>
              <option>Playfair Display</option>
              <option>Roboto</option>
              <option>Arial</option>
              <option>Times New Roman</option>
            </select>

            <label className="control-label">Font Size (px)</label>
            <input
              type="number"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />

            <label className="control-label">Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />

            <label className="control-label">Alignment</label>
            <select value={align} onChange={(e) => setAlign(e.target.value)}>
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>

            <label className="control-label">X Position (relative)</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={pos.x}
              onChange={(e) => handlePosChange("x", e.target.value)}
            />

            <label className="control-label">Y Position (relative)</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={pos.y}
              onChange={(e) => handlePosChange("y", e.target.value)}
            />

            <div className="control-actions">
              <button
                onClick={() => {
                  setCurrentIndex((i) => Math.max(0, i - 1));
                }}
                disabled={currentIndex === 0}
              >
                Prev
              </button>
              <button
                onClick={() => {
                  setCurrentIndex((i) => Math.min(names.length - 1, i + 1));
                }}
                disabled={currentIndex >= names.length - 1}
              >
                Next
              </button>
            </div>

            <div className="control-actions">
              <button
                onClick={downloadCurrent}
                disabled={!templateDataUrl || names.length === 0}
              >
                Download Current
              </button>
              <button
                onClick={downloadAllZip}
                disabled={
                  !templateDataUrl || names.length === 0 || isGenerating
                }
              >
                {isGenerating ? "Generating..." : "Download All (.zip)"}
              </button>
            </div>
          </div>

          <div className="preview">
            <div className="preview-inner">
              {templateDataUrl ? (
                <canvas ref={canvasRef} className="preview-canvas" />
              ) : (
                <div className="preview-empty">Template not uploaded</div>
              )}
              <div className="preview-info">
                Names: {names.length} • Current: {currentIndex + 1}/
                {Math.max(1, names.length)}
              </div>
            </div>
          </div>
        </div>
        <p className="footer">Made by Sarthak Tulsidas Patil</p>
        <a href="https://github.com/Precise-Goals">My Profile</a>
      </div>
    </BrowserRouter>
  );
}

export default App;
