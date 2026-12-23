/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import { BrowserRouter } from "react-router";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

// Clean, Minimal Icons (lucide-style)
const Icons = {
  Uploads: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  Text: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7V4h16v3" />
      <path d="M9 20h6" />
      <path d="M12 4v16" />
    </svg>
  ),
  Colors: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  Settings: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  Info: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  Download: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
};

function App() {
  const [activeTab, setActiveTab] = useState("uploads");

  const [templateDataUrl, setTemplateDataUrl] = useState(null);
  const [, setTemplateSize] = useState({ width: 0, height: 0 });

  const [names, setNames] = useState([]);
  const [manualNames, setManualNames] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  // Typography State
  const [fontFamily, setFontFamily] = useState("Playfair Display");
  const [fontSize, setFontSize] = useState(60);
  const [fontWeight, setFontWeight] = useState(400);
  const [isItalic, setIsItalic] = useState(false);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [color, setColor] = useState("#0f172a");
  const [align, setAlign] = useState("center");
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 }); // relative (0..1)

  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    // load JSZip from CDN
    if (!window.JSZip) {
      const s = document.createElement("script");
      s.src =
        "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);



  const [loadedImage, setLoadedImage] = useState(null);

  // 1. Load Image when templateDataUrl changes
  useEffect(() => {
    if (!templateDataUrl) return;
    const img = new Image();
    img.src = templateDataUrl;
    img.onload = () => {
      setLoadedImage(img);
      setTemplateSize({ width: img.width, height: img.height });
      // Reset pos only on new image load if needed, or keep it.
      // setPos({ x: 0.5, y: 0.5 }); 
    };
  }, [templateDataUrl]);

  // 2. Draw Canvas when content changes
  useEffect(() => {
    drawCanvas();
  }, [
    loadedImage,
    names,
    currentIndex,
    fontFamily,
    fontSize,
    fontWeight,
    isItalic,
    letterSpacing,
    color,
    align,
    pos,
  ]);

  function drawCanvas() {
    const canvas = canvasRef.current;
    if (!canvas || !loadedImage) return;
    const ctx = canvas.getContext("2d");

    // Standard Draw Function
    const draw = () => {
      canvas.width = loadedImage.width;
      canvas.height = loadedImage.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(loadedImage, 0, 0);

      if (names && names.length > 0) {
        // Safety check for index
        const safeIndex = Math.min(currentIndex, names.length - 1);
        const text = names[safeIndex] || "";

        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = "middle";

        if (ctx.letterSpacing !== undefined) {
          ctx.letterSpacing = `${letterSpacing}px`;
        } else {
          canvas.style.letterSpacing = `${letterSpacing}px`;
        }

        const fontStyle = isItalic ? "italic" : "normal";
        const fontString = `${fontStyle} ${fontWeight} ${fontSize}px "${fontFamily}"`;
        ctx.font = fontString;

        const x = pos.x * canvas.width;
        const y = pos.y * canvas.height;
        ctx.fillText(text, x, y);
      }
    };

    // Draw immediately
    draw();

    // OPTIONAL: Wait for font load if you suspect font lag, 
    // but usually unnecessary on every keystroke if font is already loaded.
    // We can keep it simple.
    const fontStyle = isItalic ? "italic" : "normal";
    const fontString = `${fontStyle} ${fontWeight} ${fontSize}px "${fontFamily}"`;
    document.fonts.load(fontString).then(() => {
      draw();
    }).catch(() => { });
  }

  function handleTemplateUpload(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = ev.target.result;
      // Image loading/sizing is now handled in the useEffect
      setTemplateDataUrl(data);
      setPos({ x: 0.5, y: 0.5 });
    };
    reader.readAsDataURL(f);
  }

  function parseCSV(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const parsed = lines.map((line) => {
      const cols = line.split(",").map((c) => c.trim());
      return cols[0];
    }).filter(Boolean);
    return parsed;
  }

  function handleCSVUpload(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      // Just set the manual names logic, the effect will update 'names'
      // actually, let's keep it simple.
      const content = String(ev.target.result);
      setManualNames(content);
      // parse immediate not needed if we use effect, but let's be explicit
      const namesList = parseCSV(content);
      setNames(namesList);
      setCurrentIndex(0);
    };
    reader.readAsText(f);
  }

  // Update names when manual input changes
  function handleManualNamesChange(e) {
    const val = e.target.value;
    setManualNames(val);
    const newNames = parseCSV(val);
    setNames(newNames);
    // Do NOT reset index on every keystroke, unless out of bounds
    if (currentIndex >= newNames.length && newNames.length > 0) {
      setCurrentIndex(0);
    }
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
    if (!window.JSZip || !templateDataUrl || !names.length) return;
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
      if (ctx.letterSpacing !== undefined) {
        ctx.letterSpacing = `${letterSpacing}px`;
      }
      const fontStyle = isItalic ? "italic" : "normal";
      ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px "${fontFamily}"`;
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

  // --- Render Components ---

  const renderPanelContent = () => {
    switch (activeTab) {
      case "uploads":
        return (
          <div className="panel-content fade-in">
            <h2 className="panel-title">Uploads</h2>
            <div className="input-group elegant-input">
              <label>Template Image</label>
              <input type="file" accept="image/*" onChange={handleTemplateUpload} />
              <span className="input-annotation">Supports PNG or JPG formats.</span>
            </div>
            <div className="input-group elegant-input">
              <label>Names CSV</label>
              <input type="file" accept=".csv,text/csv" onChange={handleCSVUpload} />
              <span className="input-annotation">One name per line.</span>
            </div>

            <div className="or-divider">OR</div>

            <div className="input-group">
              <label>Manual Input</label>
              <textarea
                className="elegant-textarea"
                placeholder="Enter names here (one per line)..."
                value={manualNames}
                onChange={handleManualNamesChange}
              />
            </div>
            <div className="info-box">
              {names.length > 0 ? (
                <>Loaded {names.length} names.</>
              ) : (
                <>Upload a CSV to start.</>
              )}
            </div>
          </div>
        );
      case "text":
        return (
          <div className="panel-content fade-in">
            <h2 className="panel-title">Typography</h2>
            <div className="input-group">
              <label>Font Family</label>
              <select className="elegant-select" value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
                <option value="Playfair Display">Playfair Display</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Lato">Lato</option>
                <option value="Open Sans">Open Sans</option>
                <option value="Roboto">Roboto</option>
                <option value="DM Sans">Google Sans</option>
                <option value="Alex Brush">Alex Brush</option>
                <option value="Dancing Script">Dancing Script</option>
                <option value="Georgia">Georgia</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Arial">Arial</option>
              </select>
            </div>
            <div className="row-group">
              <div className="input-group">
                <label>Size</label>
                <input type="number" className="elegant-number" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Weight</label>
                <select className="elegant-select" value={fontWeight} onChange={(e) => setFontWeight(Number(e.target.value))}>
                  <option value="100">Thin</option>
                  <option value="300">Light</option>
                  <option value="400">Regular</option>
                  <option value="500">Medium</option>
                  <option value="700">Bold</option>
                  <option value="900">Black</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label>Letter Spacing ({letterSpacing}px)</label>
              <input type="range" min="-5" max="50" value={letterSpacing} onChange={e => setLetterSpacing(Number(e.target.value))} className="elegant-range" />
            </div>
            <div className="row-group align-center">
              <label className="checkbox-fancy">
                <input type="checkbox" checked={isItalic} onChange={e => setIsItalic(e.target.checked)} />
                <span>Italic</span>
              </label>
              <select className="elegant-select" value={align} onChange={e => setAlign(e.target.value)}>
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
        );
      case "colors":
        return (
          <div className="panel-content fade-in">
            <h2 className="panel-title">Colors</h2>
            <div className="input-group">
              <label>Text Color</label>
              <div className="color-picker-pretty">
                <input type="color" value={color} onChange={e => setColor(e.target.value)} />
                <span>{color}</span>
              </div>
              <span className="input-annotation">Select a color for the names.</span>
            </div>
            <div className="info-box">
              Tip: Ensure the text color contrasts well with your certificate template background.
            </div>
          </div>
        );
      case "settings":
        return (
          <div className="panel-content fade-in">
            <h2 className="panel-title">Settings</h2>
            <div className="input-group">
              <label>Horizontal (X)</label>
              <input type="range" min="0" max="1" step="0.005" value={pos.x} onChange={(e) => setPos({ ...pos, x: Number(e.target.value) })} className="elegant-range" />
            </div>
            <div className="input-group">
              <label>Vertical (Y)</label>
              <input type="range" min="0" max="1" step="0.005" value={pos.y} onChange={(e) => setPos({ ...pos, y: Number(e.target.value) })} className="elegant-range" />
            </div>
            <hr className="divider" />
            <div className="input-group">
              <label>Export Batch</label>
              <button className="btn-primary full" onClick={downloadAllZip} disabled={isGenerating || !templateDataUrl}>
                {isGenerating ? "Generating..." : "Download All (.zip)"}
              </button>
            </div>
          </div>
        );
      case "info":
        return (
          <div className="panel-content fade-in">
            <h2 className="panel-title">Information</h2>
            <div className="info-box" style={{ background: 'transparent', border: 'none', padding: 0, textAlign: 'left', color: 'var(--text-main)' }}>
              <p><strong>Instructions:</strong></p>
              <ol style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--text-muted)' }}>
                <li>Upload a certificate template (PNG/JPG).</li>
                <li>Upload a CSV file containing names.</li>
                <li>Customize font, color, and position.</li>
                <li>Download individual or batch ZIP.</li>
              </ol>
              <p><strong>Credits:</strong></p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Designed with an elegant monochrome theme.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'uploads', icon: Icons.Uploads, label: 'Uploads' },
    { id: 'text', icon: Icons.Text, label: 'Text' },
    { id: 'colors', icon: Icons.Colors, label: 'Colors' },
    { id: 'settings', icon: Icons.Settings, label: 'Settings' },
    { id: 'info', icon: Icons.Info, label: 'Info' },
  ];

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="top-bar">
          <div className="logo">Cert<span className="logo-light">Gen</span></div>
          <div className="top-actions">
            <button className="btn-text" onClick={downloadCurrent} disabled={!templateDataUrl}>
              <Icons.Download /> Current
            </button>
          </div>
        </header>

        <Hero />

        <div className="main-layout" id="workspace">
          {/* EXPANDED SIDEBAR */}
          <nav className="activity-bar">
            {navItems.map(item => (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* DYNAMIC PANEL */}
          <aside className="control-panel">
            {renderPanelContent()}
          </aside>

          {/* WORKSPACE */}
          <main className="workspace">
            <div className="canvas-container">
              {templateDataUrl ? (
                <canvas ref={canvasRef} className="main-canvas" />
              ) : (
                <div className="empty-state">
                  <h3>No Design Uploaded</h3>
                  <p style={{ fontSize: '13px' }}>Go to "Uploads" to add a template.</p>
                </div>
              )}
            </div>
            {/* Navigation Overlay/Controls in Workspace */}
            {names.length > 0 && (
              <div style={{
                position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
                background: '#fff', padding: '8px 16px', borderRadius: '30px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', gap: '16px', alignItems: 'center'
              }}>
                <button
                  onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
                  disabled={currentIndex === 0}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  &larr;
                </button>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>{currentIndex + 1} / {names.length}</span>
                <button
                  onClick={() => setCurrentIndex(i => Math.min(names.length - 1, i + 1))}
                  disabled={currentIndex >= names.length - 1}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  &rarr;
                </button>
              </div>
            )}
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
