// Starting point of the app.
import * as THREE from 'three';
import { createScene } from './scene.js';
import { loadModel } from './loadModel.js';

// When you have a model, put it in assets/models/ and set its path here,
// for example: 'assets/models/burger.glb'
const MODEL_URL = null;

const viewer = document.getElementById('viewer');
const status = document.getElementById('status');

async function start() {
  const { scene } = createScene(viewer);

  if (!MODEL_URL) {
    // Temporary shape to confirm that Three.js is working
    const placeholder = new THREE.Mesh(
      new THREE.TorusGeometry(0.8, 0.35, 32, 64),
      new THREE.MeshStandardMaterial({ color: 0xd99a32, roughness: 0.55 })
    );
    placeholder.rotation.x = -Math.PI / 3;
    scene.add(placeholder);
    status.textContent = 'Placeholder shape. Drag to rotate.';
    return;
  }

  status.textContent = 'Loading model…';
  scene.add(await loadModel(MODEL_URL));
  status.textContent = '';
}

start().catch((error) => {
  console.error(error);
  status.textContent = 'The 3D view could not load. Please refresh the page.';
});
