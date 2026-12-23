import { safeFilename, uniqueNamer } from "./filenames.js";

/** Lists the images to make: every given name on every given template, with a path for each. */
export function planJobs(templates, names) {
  const uniqueFolder = uniqueNamer();
  if (names.length === 1 && templates.length > 1) {
    return templates.map((template) => ({
      template, name: names[0], path: uniqueFolder(safeFilename(`${names[0]} - ${template.name}`)),
    }));
  }
  return templates.flatMap((template) => {
    const folder = templates.length > 1 ? `${uniqueFolder(safeFilename(template.name))}/` : "";
    const unique = uniqueNamer();
    return names.map((name) => ({ template, name, path: folder + unique(safeFilename(name)) }));
  });
}
