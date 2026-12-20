Car models for Apex Hour

Put one model file per car in this folder, named after the car it replaces:

  hatch.glb    Pico RS         (hot hatch)
  gt.glb       Corvid GT       (sports coupe)
  tuner.glb    Okami R         (tuned turbo coupe)
  muscle.glb   Bronson 427     (muscle car)
  super.glb    Sarto Stradale  (mid-engine supercar)
  hyper.glb    Ampere Nine     (electric hypercar)
  proto.glb    Vanta LM        (endurance prototype)

Any car without a file keeps its built-in body.

Start the game by double-clicking play.command in the folder above this one.
Opening index.html directly will not load models.

If a model faces backwards, sits at the wrong height or does not take the
paint colour, add a config.json here. Every setting is optional:

  {
    "gt": { "flip": true, "length": 4.5, "lift": 0.02, "paint": ["Body_Paint"] },
    "super": { "file": "my-supercar/scene.gltf", "yaw": 90 }
  }

  file    a different file name, or a .gltf inside a sub-folder
  flip    true if the car drives backwards
  yaw     degrees to turn the model, if it comes out sideways
  length  car length in metres
  lift    metres to raise (or, if negative, lower) the car
  paint   names of the materials the paint colour should apply to

The browser console (View > Developer > JavaScript Console) lists each model's
material names when it loads.
