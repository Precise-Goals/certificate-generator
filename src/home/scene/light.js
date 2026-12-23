import * as THREE from "three";

/** White strip lights in a dark room, for crisp monochrome reflections. */
export function studioLight(renderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#050308");
  const strip = (color, power, x, y, z, w, h) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  strip("#ffffff", 9, -4, 4, 3, 1.2, 6);
  strip("#ffffff", 5, 5, 1, 3, 0.6, 7);
  strip("#ffffff", 3, 0, -5, 2, 7, 0.5);
  strip("#6d28d9", 6, 3, 4, -4, 6, 3);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const { texture } = pmrem.fromScene(room, 0.02);
  pmrem.dispose();
  return texture;
}
