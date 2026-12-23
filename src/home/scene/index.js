import * as THREE from "three";
import { ACTS, SEAL, between } from "./acts";
import { studioLight } from "./light";
import { createSeal } from "./seal";
import { createSheets, printSheets } from "./sheets";
import { wallTexture } from "./textures";

/** Mounts the 3D film. Throws if the browser has no WebGL. */
export function createScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  scene.environment = studioLight(renderer);
  scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight("#ffffff", 2);
  key.position.set(-3, 4, 6);
  scene.add(key, new THREE.AmbientLight("#ffffff", 0.7));

  const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 16.25), new THREE.MeshBasicMaterial({ map: wallTexture(), toneMapped: false }));
  wall.position.z = -6.5;
  const sheets = createSheets();
  const seal = createSeal();
  const stage = new THREE.Group().add(...sheets, seal);
  scene.add(wall, stage);

  let disposed = false;
  printSheets(sheets, () => disposed);

  let target = 0;
  let act = 0;
  let idle = true;
  const pointer = { x: 0, y: 0 };
  const onPointer = (e) => {
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  };
  addEventListener("pointermove", onPointer);

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = host;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const narrow = camera.aspect < 1;
    camera.position.z = narrow ? 11.5 : 8.4;
    stage.position.set(narrow ? -1.05 : 0, narrow ? 1.35 : 0, 0);
    stage.scale.setScalar(narrow ? 0.82 : 1);
    camera.updateProjectionMatrix();
  });
  resize.observe(host);

  function frame(ms) {
    act = THREE.MathUtils.lerp(act, target, idle ? 0.09 : 1);
    const time = idle ? ms / 1000 : 0;
    sheets.forEach((sheet, i) => {
      const [x, y, z, rx, ry, rz, scale] = between(ACTS, act, (place) => place(i));
      const drift = Math.sin(time * 0.7 + i * 0.6) * 0.03;
      sheet.position.set(x, y + drift, z);
      sheet.rotation.set(rx, ry, rz);
      sheet.scale.setScalar(scale);
    });
    const [x, y, z, scale] = between(SEAL, act);
    // In the second act the seal sweeps along the name like a loupe.
    const reading = Math.max(0, 1 - Math.abs(act - 1) * 2);
    seal.position.set(x + Math.sin(time * 0.8) * 0.55 * reading, y + Math.sin(time) * 0.05, z);
    seal.scale.setScalar(scale);
    seal.rotation.set(Math.sin(time * 0.5) * 0.22 * (1 - reading), Math.cos(time * 0.4) * 0.35 * (1 - reading), time * 0.1 + act * 0.8);
    if (idle) {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.7, 0.05);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, -pointer.y * 0.45, 0.05);
    }
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  const visible = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));
  visible.observe(host);

  return {
    setAct: (value) => { target = value; },
    setIdle: (value) => { idle = value; },
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      visible.disconnect();
      resize.disconnect();
      removeEventListener("pointermove", onPointer);
      scene.traverse((node) => {
        node.geometry?.dispose();
        node.material?.map?.dispose();
        node.material?.dispose();
      });
      scene.environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
