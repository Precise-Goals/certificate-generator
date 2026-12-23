import * as THREE from "three";
import { ribbon, rosette } from "../../lib/guilloche";

export function canvasTexture(width, height, paint) {
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  paint(canvas.getContext("2d"), canvas);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Black room with engraved lines and purple light: what the glass has to bend. */
export const wallTexture = () => canvasTexture(2048, 1280, (ctx) => {
  ctx.fillStyle = "#07060a";
  ctx.fillRect(0, 0, 2048, 1280);
  for (const [x, y, r, color] of [[1500, 420, 760, "#4c1d95"], [420, 1050, 700, "#2e1065"]]) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 2048, 1280);
  }
  ctx.strokeStyle = "rgb(255 255 255 / 0.2)";
  ctx.stroke(new Path2D(rosette(1420, 640, 420, 150, 22, 26) + ribbon(-20, 2070, 900, 130, 5, 24)));
});

export const grainTexture = () => {
  const texture = canvasTexture(256, 256, (ctx) => {
    const pixels = ctx.createImageData(256, 256);
    for (let i = 0; i < pixels.data.length; i += 4) {
      pixels.data.fill(110 + Math.random() * 145, i, i + 3);
      pixels.data[i + 3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
  });
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
};
