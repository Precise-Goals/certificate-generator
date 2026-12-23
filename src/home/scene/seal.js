import * as THREE from "three";
import { grainTexture } from "./textures";

/** A glass loupe with a scalloped, seal-like rim. */
export function createSeal() {
  const glass = new THREE.MeshPhysicalMaterial({
    transmission: 1, roughness: 0.13, roughnessMap: grainTexture(), thickness: 0.9, ior: 1.42,
    attenuationColor: new THREE.Color("#8b6fd6"), attenuationDistance: 2.6, envMapIntensity: 1.2,
  });
  const outline = Array.from({ length: 361 }, (_, i) => {
    const angle = (i / 360) * Math.PI * 2;
    const r = 0.78 + 0.035 * Math.sin(20 * angle);
    return new THREE.Vector2(r * Math.cos(angle), r * Math.sin(angle));
  });
  const shape = new THREE.Shape(outline);
  shape.holes.push(new THREE.Path().absarc(0, 0, 0.6, 0, Math.PI * 2, true));
  const rim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 6, curveSegments: 90 }),
    glass,
  );
  rim.position.z = -0.05;
  // Weaker and clearer than the rim, so it magnifies what lies behind instead of scattering it.
  const clear = new THREE.MeshPhysicalMaterial({ transmission: 1, roughness: 0, thickness: 0.35, ior: 1.22, envMapIntensity: 1 });
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.6, 64, 40), clear);
  lens.scale.z = 0.24;
  return new THREE.Group().add(rim, lens);
}
