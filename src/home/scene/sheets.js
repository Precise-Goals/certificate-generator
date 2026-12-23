import * as THREE from "three";
import { loadFont } from "../../lib/fonts";
import { drawCertificate } from "../../lib/render";
import { createTemplate, starters } from "../../lib/templates";
import { canvasTexture } from "./textures";

const PEOPLE = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson", "Srinivasa Ramanujan", "Hedy Lamarr", "Chien-Shiung Wu", "Satyendra Nath Bose", "Rosalind Franklin"];

/** Nine gently curved sheets, blank until printSheets fills them. */
export function createSheets() {
  const blank = canvasTexture(4, 4, (ctx) => { ctx.fillStyle = "#17121f"; ctx.fillRect(0, 0, 4, 4); });
  const geometry = new THREE.PlaneGeometry(3, 2.121, 32, 1);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) position.setZ(i, -0.045 * position.getX(i) ** 2);
  geometry.computeVertexNormals();
  return PEOPLE.map(() => new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: blank, roughness: 1, side: THREE.DoubleSide })));
}

/** Prints a real certificate on every sheet, using the studio's own renderer. */
export async function printSheets(sheets, isCancelled) {
  const templates = await Promise.all(starters.map(({ name, src, style }) => createTemplate(name, src, style)));
  await Promise.all(sheets.map(async (sheet, i) => {
    const template = { ...templates[i % 3], width: 1400, height: 990 };
    await loadFont(template.style, PEOPLE[i]).catch(() => {}); // offline: a system font still shows the idea
    if (!isCancelled()) sheet.material.map = canvasTexture(1, 1, (_, canvas) => drawCertificate(canvas, template, PEOPLE[i]));
  }));
}
