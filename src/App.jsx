import { useEffect, useRef, useState } from "react";
import "./App.css";
import Backdrop from "./components/Backdrop";
import ExportPanel from "./components/ExportPanel";
import LetteringPanel from "./components/LetteringPanel";
import NamesPanel from "./components/NamesPanel";
import Stage from "./components/Stage";
import TemplatePanel from "./components/TemplatePanel";
import { exportJobs } from "./lib/export";
import { planJobs } from "./lib/jobs";
import { namesFromCsv, namesFromLines } from "./lib/names";
import { createTemplate, defaultStyle, starters } from "./lib/templates";

export default function App() {
  const [templates, setTemplates] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [namesText, setNamesText] = useState("");
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState("template");
  const [format, setFormat] = useState("png");
  const [progress, setProgress] = useState(null);
  const [errors, setErrors] = useState({});
  const namesRef = useRef(null);
  const abortRef = useRef(null);

  const names = namesFromLines(namesText);
  const current = Math.max(0, Math.min(index, names.length - 1));
  const template = templates.find((t) => t.id === activeId);
  const setError = (area, message) => setErrors((all) => ({ ...all, [area]: message }));

  // Open on a working example instead of a blank page.
  useEffect(() => {
    let live = true;
    const { name, src, style } = starters[0];
    createTemplate(name, src, style).then((sample) => {
      if (!live) return;
      setTemplates((all) => (all.length ? all : [{ ...sample, sample: true }]));
      setActiveId((id) => id ?? sample.id);
    }, () => {});
    return () => {
      live = false;
    };
  }, []);

  function addTemplates(added) {
    if (!added.length) return;
    // The untouched example gives way, so it never ends up in someone's batch.
    setTemplates((all) => [...all.filter((t) => !t.sample), ...added]);
    setActiveId(added[0].id);
    setError("export", null);
  }

  async function uploadTemplates(files) {
    if (!files.length) return;
    const style = template && !template.sample ? template.style : defaultStyle;
    const results = await Promise.allSettled(files.map(async (file) => {
      const src = URL.createObjectURL(file);
      try {
        return await createTemplate(file.name.replace(/\.[^.]+$/, ""), src, style);
      } catch (error) {
        URL.revokeObjectURL(src);
        throw error;
      }
    }));
    addTemplates(results.filter((r) => r.status === "fulfilled").map((r) => r.value));
    const failed = files.filter((_, i) => results[i].status === "rejected").map((file) => file.name);
    setError("templates", failed.length
      ? `${failed.join(", ")} could not be opened as an image. Save it as PNG or JPG and upload it again.`
      : null);
  }

  function removeTemplate(id) {
    const removed = templates.find((t) => t.id === id);
    const rest = templates.filter((t) => t.id !== id);
    if (removed.src.startsWith("blob:")) URL.revokeObjectURL(removed.src);
    setTemplates(rest);
    if (id === activeId) setActiveId(rest[0]?.id ?? null);
  }

  const changeStyle = (patch) =>
    setTemplates((all) => all.map((t) =>
      t.id === activeId ? { ...t, sample: false, style: { ...t.style, ...patch } } : t));

  function changeNames(text) {
    setNamesText(text);
    setError("names", null);
  }

  async function uploadNames(file) {
    try {
      const imported = namesFromCsv(await file.text());
      if (!imported.length) return setError("names", `${file.name} has no names in it. Choose another file.`);
      changeNames(imported.join("\n"));
      setIndex(0);
    } catch {
      setError("names", `${file.name} could not be read. Choose it again.`);
    }
  }

  async function runExport(jobs) {
    if (progress) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setError("export", null);
    setProgress({ done: 0, total: jobs.length });
    try {
      await exportJobs(jobs, {
        format,
        signal: controller.signal,
        onProgress: (done) => setProgress({ done, total: jobs.length }),
      });
    } catch {
      setError("export", "The export stopped before it finished. Check your connection, or try JPG or fewer names.");
    } finally {
      setProgress(null);
    }
  }

  function exportMany() {
    if (!template) return setError("export", "Add a template first, then download.");
    if (!names.length) {
      setError("names", "Add at least one name to make certificates.");
      namesRef.current.focus();
      return;
    }
    runExport(planJobs(mode, { templates, names, template, name: names[current] }));
  }

  function exportOne() {
    if (!names.length) return exportMany();
    runExport(planJobs("template", { template, names: [names[current]] }));
  }

  return (
    <>
      <a className="skip" href="#studio">Skip to the studio</a>
      <Backdrop />
      <header>
        <h1>Cerit</h1>
        <p>Put every name on your certificates.</p>
      </header>
      <main id="studio">
        <div className="glass area-stage">
          <Stage template={template} names={names} index={current} onIndex={setIndex}
            onMove={changeStyle} onDownload={exportOne} />
        </div>
        <div className="glass area-setup">
          <div className="scroll">
            <TemplatePanel templates={templates} activeId={activeId} error={errors.templates}
              onSelect={setActiveId} onRemove={removeTemplate} onUpload={uploadTemplates}
              onAddStarter={async ({ name, src, style }) => addTemplates([await createTemplate(name, src, style)])} />
            <NamesPanel value={namesText} names={names} error={errors.names} inputRef={namesRef}
              onChange={changeNames} onUpload={uploadNames} />
          </div>
        </div>
        <div className="glass area-lettering">
          <div className="scroll">
            {template ? (
              <LetteringPanel template={template} canCopy={templates.length > 1} onChange={changeStyle}
                onCopyToAll={() => setTemplates((all) => all.map((t) => ({ ...t, sample: false, style: template.style })))} />
            ) : (
              <section><h2>Lettering</h2><p className="note">Add a template to style its lettering.</p></section>
            )}
          </div>
        </div>
        <div className="glass area-export">
          <ExportPanel mode={mode} format={format} templates={templates} names={names} template={template}
            name={names[current]} progress={progress} error={errors.export} onMode={setMode} onFormat={setFormat}
            onExport={exportMany} onCancel={() => abortRef.current.abort()} />
        </div>
      </main>
      <footer>
        <p>Made by Sarthak Tulsidas Patil</p>
        <a href="mailto:sarthakpatil.ug@gmail.com">sarthakpatil.ug@gmail.com</a>
        <a href="https://github.com/Precise-Goals" target="_blank" rel="noopener noreferrer">GitHub</a>
      </footer>
    </>
  );
}
