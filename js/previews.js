// Small 3D previews on the ingredient cards. Drag to rotate, tap to select.
// One hidden renderer draws them all, because phones limit WebGL contexts.
import * as THREE from 'three';

const SIZE = 200;
let renderer;

export function addPreview(canvas, model) {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(SIZE, SIZE, false);
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0, 2.4, 3.6);
  camera.lookAt(0, 0, 0);
  const light = new THREE.DirectionalLight(0xffffff, 1.5);
  light.position.set(2, 4, 3);
  scene.add(model, light, new THREE.HemisphereLight(0xffffff, 0x8a7a70, 2));

  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext('2d');
  const draw = () => {
    renderer.render(scene, camera);
    context.clearRect(0, 0, SIZE, SIZE);
    context.drawImage(renderer.domElement, 0, 0);
  };
  draw();

  let start = null;
  let lastX = 0;
  let dragged = false;
  canvas.addEventListener('pointerdown', (event) => {
    start = lastX = event.clientX;
    dragged = false;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (start === null) return;
    if (Math.abs(event.clientX - start) > 6) dragged = true;
    model.rotation.y += (event.clientX - lastX) * 0.02;
    lastX = event.clientX;
    draw();
  });
  const end = () => { start = null; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  // A drag should rotate only; a tap falls through to the label and selects
  canvas.addEventListener('click', (event) => { if (dragged) event.preventDefault(); });
}
