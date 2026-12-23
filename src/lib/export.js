import JSZip from "jszip";
import { certificateBlob } from "./render.js";

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: filename }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Makes every job and downloads one image, or a ZIP for several. Returns false if cancelled. */
export async function exportJobs(jobs, { format, signal, onProgress }) {
  const type = format === "jpg" ? "image/jpeg" : "image/png";
  const canvas = document.createElement("canvas");
  const zip = new JSZip();
  // shortcut: the whole ZIP is held in memory, stream it to disk if batches reach thousands of large PNGs.
  for (const [i, { template, name, path }] of jobs.entries()) {
    const blob = await certificateBlob(canvas, template, name, type);
    if (signal?.aborted) return false;
    if (jobs.length === 1) {
      download(blob, `${path}.${format}`);
      return true;
    }
    zip.file(`${path}.${format}`, blob);
    onProgress?.(i + 1);
  }
  const archive = await zip.generateAsync({ type: "blob" });
  if (signal?.aborted) return false;
  download(archive, "cerit-certificates.zip");
  return true;
}
