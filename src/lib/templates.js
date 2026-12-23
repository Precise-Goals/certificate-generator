import { ribbon, rosette } from "./guilloche.js";

export const defaultStyle = {
  family: "Playfair Display",
  weight: 400,
  italic: false,
  size: 0.05, // of the template width
  spacing: 0, // of the letter size
  color: "#0f172a",
  align: "center",
  x: 0.5,
  y: 0.5,
};

/** Reads an image and pairs it with its lettering. Rejects if the browser cannot decode it. */
export async function createTemplate(name, src, style) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return {
    id: crypto.randomUUID(),
    name,
    src,
    image,
    width: image.naturalWidth,
    height: image.naturalHeight,
    style: { ...defaultStyle, ...style },
    originalSize: style?.size ?? defaultStyle.size,
  };
}

function certificateSvg({ paper, ink, art, defs = "" }) {
  const text = (y, size, spacing, content) =>
    `<text x="1000" y="${y}" font-size="${size}" letter-spacing="${spacing}" text-anchor="middle" fill="${ink}" font-family="Georgia, 'Times New Roman', serif">${content}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1414" viewBox="0 0 2000 1414">
    <defs>${defs}</defs><rect width="2000" height="1414" fill="${paper}"/>${art}
    ${text(400, 104, 22, "CERTIFICATE")}${text(476, 34, 14, "OF ACHIEVEMENT")}
    ${text(600, 32, 2, "This certificate is presented to")}
    <path d="M520 800H1480" stroke="${ink}" stroke-opacity=".5" stroke-width="2"/>
    ${text(880, 32, 2, "in recognition of outstanding work and dedication")}
    <path d="M360 1160H760M1240 1160H1640" stroke="${ink}" stroke-opacity=".6" stroke-width="2"/>
    <text x="560" y="1206" font-size="28" text-anchor="middle" fill="${ink}" font-family="Georgia, serif">Date</text>
    <text x="1440" y="1206" font-size="28" text-anchor="middle" fill="${ink}" font-family="Georgia, serif">Signature</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const lines = (d, color, opacity) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.5"/>`;
const seal = (color) => lines(rosette(1000, 1140, 78, 26, 14, 9), color, 0.8);

export const starters = [
  {
    name: "Nocturne",
    src: certificateSvg({
      paper: "#0b0910",
      ink: "#f4f2f7",
      defs: `<radialGradient id="g"><stop stop-color="#3b1a6e"/><stop offset="1" stop-color="#3b1a6e" stop-opacity="0"/></radialGradient>`,
      art: `<circle cx="1800" cy="120" r="900" fill="url(#g)"/><circle cx="150" cy="1350" r="800" fill="url(#g)"/>
        ${lines(rosette(0, 0, 330, 80, 18, 14) + rosette(2000, 1414, 330, 80, 18, 14), "#fff", 0.4)}
        <rect x="60" y="60" width="1880" height="1294" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>${seal("#fff")}`,
    }),
    style: { family: "Pinyon Script", size: 0.065, color: "#ffffff", y: 0.51 },
  },
  {
    name: "Banknote",
    src: certificateSvg({
      paper: "#ffffff",
      ink: "#141218",
      art: `${lines(ribbon(70, 1930, 120, 42, 22, 12) + ribbon(70, 1930, 1294, 42, 22, 12), "#141218", 0.7)}
        ${lines(rosette(1000, 707, 520, 90, 24, 10), "#141218", 0.07)}
        <rect x="70" y="60" width="1860" height="1294" fill="none" stroke="#141218" stroke-width="4"/>${seal("#141218")}`,
    }),
    style: { family: "Playfair Display", size: 0.055, color: "#141218", y: 0.515 },
  },
  {
    name: "Graphite",
    src: certificateSvg({
      paper: "#dcdbe0",
      ink: "#1b1920",
      art: `<path d="M0 0H2000V190H0ZM0 1284H2000V1414H0Z" fill="#1b1920"/>
        ${lines(ribbon(0, 2000, 95, 60, 14, 16), "#fff", 0.45)}${seal("#1b1920")}`,
    }),
    style: { family: "Cormorant Garamond", weight: 600, size: 0.06, color: "#1b1920", y: 0.515 },
  },
];
