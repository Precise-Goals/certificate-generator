import { MathUtils } from "three";

const { lerp, smoothstep } = MathUtils;

// Where sheet i sits in each act: [x, y, z, rotateX, rotateY, rotateZ, scale]
export const ACTS = [
  (i) => [1.35, 0, -i * 0.02, -0.12, -0.42, 0.06, i ? 0.9 : 1],
  (i) => [1.2, 0, -i * 0.02, 0, -0.08, 0, i ? 1.1 : 1.14],
  (i) => [1.45 + (i % 2 ? 0.78 : -0.78), 2.7 - i * 0.7, i % 2 ? -0.25 : 0.15, 0, i % 2 ? -0.22 : 0.16, i % 2 ? -0.05 : 0.04, 0.56], // two columns, so every name shows
  (i) => [1.35 + ((i % 3) - 1) * 1.36, (1 - Math.floor(i / 3)) * 0.98, -0.4, 0, -0.16, 0, 0.42],
];
// The seal's place in each act: [x, y, z, scale]
export const SEAL = [[-0.12, -0.92, 1.1, 0.9], [1.1, -0.02, 0.7, 1.3], [-0.55, 1.0, 1.4, 0.7], [3.1, -1.05, 1.1, 0.6]];

/** The place between two acts. `pick` reads one item out of an act. */
export const between = (list, act, pick = (x) => x) => {
  const from = Math.min(Math.floor(act), list.length - 1);
  const to = Math.min(from + 1, list.length - 1);
  // Hold each act for a moment before moving to the next.
  const t = smoothstep(act - from, 0.2, 0.8);
  const [a, b] = [pick(list[from]), pick(list[to])];
  return a.map((value, i) => lerp(value, b[i], t));
};
