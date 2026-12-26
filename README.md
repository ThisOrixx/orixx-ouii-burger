# 3D models

Put `.glb` files in this folder, using lowercase names without spaces (for example `burger.glb`).
Then set `MODEL_URL` in `js/main.js`.

Aim for small files (ideally under 5 MB) so they load quickly on phones.
Models compressed with Draco or Meshopt need an extra decoder in `js/loadModel.js`.
