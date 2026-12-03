const sketch = require("./sketch");

const loop = (world) => {
  while (sketch.running()) {
    sketch.update(world.game, world.words, world.shuffle);
    sketch.draw(world);
  }
};

const main = () => {
  const world = sketch.setup();
  loop(world);
  sketch.teardown();
};

main();
