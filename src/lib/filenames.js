/** Keeps every script readable; only drops what file systems reject. */
export const safeFilename = (name) =>
  name.replace(/[\\/:*?"<>|\p{Cc}]/gu, "_").slice(0, 100).replace(/[. ]+$/, "") || "certificate";

/** Returns a function that numbers repeats, so no file overwrites another. */
export function uniqueNamer() {
  const used = new Set();
  return (name) => {
    let candidate = name;
    // Windows and macOS treat "ada" and "Ada" as the same file.
    for (let n = 2; used.has(candidate.toLowerCase()); n++) candidate = `${name} (${n})`;
    used.add(candidate.toLowerCase());
    return candidate;
  };
}
