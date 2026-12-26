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
    // Temporary stacked-shape burger until the GLB model is ready
    const burger = new THREE.Group();
    const addLayer = (top, bottom, height, y, color) => {
      const layer = new THREE.Mesh(
        new THREE.CylinderGeometry(top, bottom, height, 48),
        new THREE.MeshStandardMaterial({ color, roughness: 0.65 })
      );
      layer.position.y = y;
      burger.add(layer);
    };
    addLayer(1, 0.9, 0.3, -0.46, 0xc98a3c); // bottom bun
    addLayer(1.08, 1.08, 0.28, -0.17, 0x5a2e1b); // patty
    addLayer(1.14, 1.14, 0.08, 0.01, 0xf0b429); // cheese
    addLayer(1.12, 1.12, 0.1, 0.1, 0x5f8f3a); // lettuce
    addLayer(0.6, 1.02, 0.48, 0.39, 0xd99a44); // top bun
    scene.add(burger);
    status.textContent = 'Placeholder burger. Drag to rotate.';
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
