// Sets up the 3D world: scene, camera, lights, renderer and controls.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createScene(container, onFrame) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 1.5, 5);

  // alpha: true lets the CSS background show through
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  // Cap the pixel ratio so high-density phones stay smooth
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Drag to rotate, scroll or pinch to zoom
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 3;
  controls.maxDistance = 8;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a70, 2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2);
  keyLight.position.set(3, 5, 4);
  scene.add(keyLight);

  // Keep the picture sharp and correctly shaped when the screen size changes
  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Widen the view on tall phone screens so the model isn't cut off
    camera.fov = camera.aspect < 1 ? 50 : 40;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  const clock = new THREE.Timer();
  renderer.setAnimationLoop((time) => {
    clock.update(time);
    onFrame?.(clock.getDelta());
    if (!container.clientWidth) return; // hidden, for example on the start screen
    controls.update();
    renderer.render(scene, camera);
  });

  return { scene };
}
