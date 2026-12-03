const r = require("raylib");
const u = require("./game_ui");
const w = require("./word_collection");

const setup = () => {
  const screen = {
    width: 800,
    height: 500,
    fps: 50,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Word Scramble Game");
  r.SetTargetFPS(screen.fps);

  const words = w.words;

  const shuffle = {
    shuffledWords: [],
    currentIndex: 0,
  };

  const game = {
    word: getRandomWord(words, shuffle),
    userInput: "",
    result: null,
    attempts: 0,
  };

  game.scrambledWord = scrambleTheWord(game.word);

  return { screen, words, game, shuffle };
};

const shuffle = (...words) => {
  for (let i = words.length - 1; i > 0; i--) {
    const randomPos = Math.floor(Math.random() * (i + 1));

    [words[i], words[randomPos]] = [words[randomPos], words[i]];
  }

  return words;
};

const getRandomWord = (words, { shuffledWords, currentIndex }) => {
  if (currentIndex >= shuffledWords.length) {
    shuffledWords = shuffle(...words);
    currentIndex = 0;
  }

  return shuffledWords[currentIndex++].toUpperCase();
};

const scrambleTheWord = (word) => {
  const letters = shuffle(...word.split(""));
  const scrambledWord = "".concat(...letters);

  return scrambledWord !== word ? scrambledWord : scrambleTheWord(word);
};

const isAnswerCorrect = (game) => {
  const { word, userInput } = game;

  return word === userInput.toUpperCase();
};

const resetAnswer = (game) => {
  game.result = null;
  game.userInput = "";
};

const readUserInput = (game) => {
  let char = r.GetCharPressed();

  while (char !== 0) {
    game.userInput += String.fromCharCode(char);
    char = r.GetCharPressed();
  }
};

const handleEnter = (game) => {
  if (!game.result) {
    if (game.userInput.length > 0) {
      game.attempts++;
    }
  }
  game.result = isAnswerCorrect(game);
};

const shouldMoveToNextWord = (game) => {
  return r.IsKeyPressed(r.KEY_RIGHT) && game.result === true;
};

const moveToNextWord = (game, words, shuffle) => {
  game.word = getRandomWord(words, shuffle);
  game.scrambledWord = scrambleTheWord(game.word);
  game.attempts = 0;

  resetAnswer(game);
};

const handleKeyboardInput = (game, words, shuffle) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    handleEnter(game);
    return;
  }

  if (shouldMoveToNextWord(game)) {
    moveToNextWord(game, words, shuffle);
    return;
  }

  if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
    game.userInput = game.userInput.slice(0, -1);
    return;
  }

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    resetAnswer(game);
    return;
  }

  if (game.result !== true) {
    readUserInput(game);
  }
};

const update = (game, words, shuffle) => {
  handleKeyboardInput(game, words, shuffle);
};

const draw = (world) => {
  const background = { r: 0, g: 150, b: 75, a: 255 };

  r.BeginDrawing();
  r.ClearBackground(background);

  u.drawUI(world.game);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
