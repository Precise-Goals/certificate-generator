import { useEffect, useRef, useState } from "react";
import "./App.css";
import Backdrop from "./components/Backdrop";
import ExportBar from "./components/ExportBar";
import Filmstrip from "./components/Filmstrip";
import Ledger from "./components/Ledger";
import Lettering from "./components/Lettering";
import Stage from "./components/Stage";
import { exportJobs } from "./lib/export";
import { planJobs } from "./lib/jobs";
import { namesFromCsv, namesFromLines } from "./lib/names";
import { createTemplate, defaultStyle, starters } from "./lib/templates";

export default function App() {
  const [templates, setTemplates] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [namesText, setNamesText] = useState("");
  const [index, setIndex] = useState(0);
  const [who, setWho] = useState("all");
  const [where, setWhere] = useState("one");
  const [preview, setPreview] = useState(null); // a font being tried on, not yet chosen
  const [format, setFormat] = useState("png");
  const [progress, setProgress] = useState(null);
  const [errors, setErrors] = useState({});
  const namesRef = useRef(null);
  const abortRef = useRef(null);

  const names = namesFromLines(namesText);
  const current = Math.max(0, Math.min(index, names.length - 1));
  const template = templates.find((t) => t.id === activeId);
  const chosenNames = who === "all" ? names : names.slice(current, current + 1);
  const chosenTemplates = where === "all" ? templates : templates.filter((t) => t.id === activeId);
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

  function exportChosen() {
    if (!template) return setError("export", "Add a template first, then download.");
    if (!names.length) {
      setError("names", "Add at least one name to make certificates.");
      namesRef.current.focus();
      return;
    }
    runExport(planJobs(chosenTemplates, chosenNames));
  }

  return (
    <>
      <a className="skip" href="#studio">Skip to the studio</a>
      <Backdrop />
      <header>
        <h1><a href="/">Cerit</a></h1>
        <a className="text-button" href="/#docs">Read the docs</a>
      </header>
      <main id="studio">
        <div className="table">
          <Stage template={template && preview ? { ...template, style: { ...template.style, ...preview } } : template}
            names={names} index={current} onIndex={setIndex} onMove={changeStyle} />
          <Filmstrip templates={templates} activeId={activeId} error={errors.templates}
            onSelect={setActiveId} onRemove={removeTemplate} onUpload={uploadTemplates}
            onAddStarter={async ({ name, src, style }) => addTemplates([await createTemplate(name, src, style)])} />
        </div>
        <div className="glass area-names">
          <Ledger value={namesText} names={names} index={current} error={errors.names} inputRef={namesRef}
            onChange={changeNames} onIndex={setIndex} onUpload={uploadNames} />
        </div>
        <div className="glass area-lettering">
          {template ? (
            <Lettering template={template} canCopy={templates.length > 1} onChange={changeStyle} onPreview={setPreview}
              onCopyToAll={() => setTemplates((all) => all.map((t) => ({ ...t, sample: false, style: template.style })))} />
          ) : (
            <p className="note">Add a template to style its lettering.</p>
          )}
        </div>
        <div className="glass area-export">
          <ExportBar who={who} where={where} format={format} templates={templates} names={names} template={template}
            name={names[current]} total={chosenTemplates.length * chosenNames.length} progress={progress} error={errors.export}
            onWho={setWho} onWhere={setWhere} onFormat={setFormat}
            onExport={exportChosen} onCancel={() => abortRef.current.abort()} />
        </div>
      </main>
    </>
  );
}
