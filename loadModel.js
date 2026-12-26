// Loads a .glb file and prepares it for the scene.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// Returns the model, centred and scaled so its longest side is `size` units.
export async function loadModel(url, size = 2) {
  const gltf = await loader.loadAsync(url);
  const model = gltf.scene;

  const box = new THREE.Box3().setFromObject(model);
  const dimensions = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(center);

  // The wrapper group is scaled, so the centring above stays correct
  const group = new THREE.Group();
  group.add(model);
  group.scale.setScalar(size / Math.max(dimensions.x, dimensions.y, dimensions.z));

  return group;
}
