// Loads a .glb file and prepares it for the scene.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// Our models are Draco-compressed, so the loader needs a decoder
const draco = new DRACOLoader()
  .setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/libs/draco/gltf/');
const loader = new GLTFLoader().setDRACOLoader(draco);

// Returns the model, centred and scaled so its longest side is `size` units.
// `tilt` turns models that were exported standing on their edge.
export async function loadModel(url, size = 2, tilt = 0) {
  const gltf = await loader.loadAsync(url);
  const model = new THREE.Group();
  model.add(gltf.scene);
  model.rotation.x = tilt;

  const box = new THREE.Box3().setFromObject(model);
  const dimensions = box.getSize(new THREE.Vector3());
  model.position.sub(box.getCenter(new THREE.Vector3()));

  // The wrapper group is scaled, so the centring above stays correct
  const group = new THREE.Group();
  group.add(model);
  group.scale.setScalar(size / Math.max(dimensions.x, dimensions.y, dimensions.z));
  group.userData.height = dimensions.y * group.scale.x;

  return group;
}
