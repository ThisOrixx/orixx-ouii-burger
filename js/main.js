// Starting point of the app: assembles the burger as ingredients are chosen.
import * as THREE from 'three';
import { createScene } from './scene.js';
import { loadModel } from './loadModel.js';
import { addPreview } from './previews.js';
import { INGREDIENTS, FULL_BURGER } from './ingredients.js';

const viewer = document.getElementById('viewer');
const status = document.getElementById('status');

const layers = new Map(); // ingredient id -> model in the central scene
let chosen = new Set();
let isFinal = false;
let fullBurger = null;
let loadingFull = null;
let stack;

function setStatus() {
  const waiting = isFinal
    ? !fullBurger
    : INGREDIENTS.some((item) => chosen.has(item.id) && !layers.has(item.id));
  if (waiting) status.textContent = 'Loading model…';
  else if (!isFinal && !chosen.size) status.textContent = 'Tap an ingredient to add it.';
  else status.textContent = '';
}

// Decides what is visible and where each layer should sit
function arrange() {
  if (!stack) return;
  let top = 0;
  const placed = [];
  for (const item of INGREDIENTS) {
    const layer = layers.get(item.id);
    if (!layer) continue;
    const show = !isFinal && chosen.has(item.id);
    if (show) {
      const { height } = layer.userData;
      layer.userData.target = top + height / 2;
      // New layers start above the burger and drop into place
      if (!layer.visible) layer.position.y = layer.userData.target + 1.5;
      top += height * 0.78; // slight overlap hides gaps between layers
      placed.push(layer);
    }
    layer.visible = show;
  }
  placed.forEach((layer) => { layer.userData.target -= top / 2; });
  if (fullBurger) fullBurger.visible = isFinal;
  setStatus();
}

async function loadFullBurger() {
  loadingFull ??= loadModel(FULL_BURGER.url, FULL_BURGER.size);
  fullBurger = await loadingFull;
  stack.add(fullBurger);
  arrange();
}

function showError(error) {
  console.error(error);
  loadingFull = null;
  status.textContent = 'A 3D model could not load. Please refresh the page.';
}

function start() {
  const { scene } = createScene(viewer, (delta) => {
    const ease = 1 - Math.exp(-9 * delta);
    for (const layer of layers.values()) {
      if (layer.visible) layer.position.y += (layer.userData.target - layer.position.y) * ease;
    }
  });
  stack = new THREE.Group();
  scene.add(stack);

  document.addEventListener('stepchange', ({ detail }) => {
    chosen = new Set(detail.selected);
    isFinal = detail.isFinal;
    if (isFinal && !fullBurger) loadFullBurger().catch(showError);
    arrange();
  });

  for (const item of INGREDIENTS) {
    loadModel(item.url, item.size, item.tilt).then((model) => {
      const preview = model.clone();
      preview.scale.multiplyScalar(2 / item.size);
      addPreview(document.querySelector(`canvas[data-preview="${item.id}"]`), preview);
      model.visible = false;
      layers.set(item.id, model);
      stack.add(model);
      arrange();
    }).catch(showError);
  }
  setStatus();
}

try {
  start();
} catch (error) {
  console.error(error);
  status.textContent = 'The 3D view could not load. Please refresh the page.';
}
