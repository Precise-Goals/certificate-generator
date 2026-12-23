import { fontString, loadFont } from "./fonts.js";

const MARGIN = 0.04;

/** How much to shrink text so it stays inside the certificate. Never enlarges. */
export function fitScale(textWidth, canvasWidth, x, align) {
  const left = (x - MARGIN) * canvasWidth;
  const right = (1 - MARGIN - x) * canvasWidth;
  const room = { left: right, right: left, center: 2 * Math.min(left, right) }[align];
  return Math.min(1, Math.max(0.2, room / textWidth));
}

/** Draws one certificate at the template's full size. The font must already be loaded. */
export function drawCertificate(canvas, { image, width, height, style }, text, background) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(image, 0, 0, width, height);

  const setSize = (px) => {
    ctx.letterSpacing = `${style.spacing * px}px`;
    ctx.font = fontString(style, px);
  };
  let px = style.size * width;
  setSize(px);
  px *= fitScale(ctx.measureText(text).width || 1, width, style.x, style.align);
  setSize(px);

  // Canvas adds spacing after the last letter too, which pushes the text off its anchor.
  const trailing = { left: 0, center: 0.5, right: 1 }[style.align] * style.spacing * px;
  ctx.fillStyle = style.color;
  ctx.textAlign = style.align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, style.x * width + trailing, style.y * height);
}

export async function certificateBlob(canvas, template, text, type) {
  await loadFont(template.style, text);
  drawCertificate(canvas, template, text, type === "image/jpeg" ? "#fff" : undefined);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, 0.92));
  if (!blob) throw new Error("The browser could not create this image");
  return blob;
}
