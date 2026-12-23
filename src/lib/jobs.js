import { safeFilename, uniqueNamer } from "./filenames.js";

/**
 * Lists the images to make.
 * mode "name": one name on every template. "template": every name on one template. "batch": everything.
 */
export function planJobs(mode, { templates, names, template, name }) {
  if (mode === "name") {
    const unique = uniqueNamer();
    return templates.map((t) => ({ template: t, name, path: unique(safeFilename(`${name} - ${t.name}`)) }));
  }
  const uniqueFolder = uniqueNamer();
  return (mode === "batch" ? templates : [template]).flatMap((t) => {
    const folder = mode === "batch" ? `${uniqueFolder(safeFilename(t.name))}/` : "";
    const unique = uniqueNamer();
    return names.map((n) => ({ template: t, name: n, path: folder + unique(safeFilename(n)) }));
  });
}
