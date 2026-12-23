const TAU = Math.PI * 2;

/** One closed ring of interlaced waves, like the engraving on banknotes. */
export function rosette(cx, cy, radius, depth, lobes, lines, steps = lobes * 10) {
  return Array.from({ length: lines }, (_, line) => {
    const points = Array.from({ length: steps }, (_, step) => {
      const angle = (step / steps) * TAU;
      const r = radius + depth * Math.sin(lobes * angle + (line / lines) * TAU);
      return `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`;
    });
    return `M${points.join("L")}Z`;
  }).join("");
}

/** A horizontal ribbon of interlaced waves. */
export function ribbon(x1, x2, y, depth, waves, lines) {
  const steps = waves * 10;
  return Array.from({ length: lines }, (_, line) => {
    const points = Array.from({ length: steps + 1 }, (_, step) => {
      const t = step / steps;
      const offset = depth * Math.sin(waves * t * TAU + (line / lines) * TAU);
      return `${(x1 + (x2 - x1) * t).toFixed(1)} ${(y + offset).toFixed(1)}`;
    });
    return `M${points.join("L")}`;
  }).join("");
}
