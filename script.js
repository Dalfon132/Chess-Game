// script.js
let secretNumber;
let maxNumber;
const $ = (id) => document.getElementById(id);
const guessInput = $('guess');
const guessBtn = $('guessBtn');
const newGameBtn = $('newGame');
const msg = $('msg');
const levelSelect = $('level');

function startNewGame() {
  maxNumber = Number(levelSelect.value);
  secretNumber = Math.floor(Math.random() * maxNumber) + 1;
  msg.textContent = `New game started! Guess a number between 1 and ${maxNumber}.`;
  guessInput.value = '';
  guessInput.focus();
}

function checkGuess() {
  const guess = Number(guessInput.value);
  if (!Number.isFinite(guess)) {
    msg.textContent = 'Please enter a valid number.';
    return;
  }

  if (guess < secretNumber) {
    msg.textContent = 'Too low! Try a higher number.';
  } else if (guess > secretNumber) {
    msg.textContent = 'Too high! Try a lower number.';
  } else {
    msg.textContent = `🎉 Correct! The secret number was ${secretNumber}. I dare you to try again if you have the guts....`;
  }
}

guessBtn.addEventListener('click', checkGuess);
newGameBtn.addEventListener('click', startNewGame);
levelSelect.addEventListener('change', startNewGame);

// start the first game automatically
startNewGame();