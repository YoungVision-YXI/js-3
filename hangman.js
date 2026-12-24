// ב
let wordToGuess = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;

function start() {
  hiddenWord = "_".repeat(wordToGuess.length);
  wrongGuesses = 0;
  render();
}

function renderWord() {
  document.body.innerHTML += "<p>" + hiddenWord.split("").join(" ") + "</p>";
}

function renderImage() {
  document.body.innerHTML += '<img src="images/' + wrongGuesses + '.svg" alt="">';
}

function renderKeyboard() {
  const startCode = "a".charCodeAt(0);
  const endCode = "z".charCodeAt(0);

  for (let code = startCode; code <= endCode; code++) {
    const letter = String.fromCharCode(code);
    document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
  }
}
function render() {
  document.body.innerHTML = "";
  renderImage();
  if (
    hiddenWord.toLowerCase() !== wordToGuess.toLowerCase() &&
    wrongGuesses < 7
  ) {
    renderKeyboard();
    renderWord();
  } else if (hiddenWord.toLowerCase() === wordToGuess.toLowerCase()) {
    document.body.innerHTML += "<p>כל הכבוד!</p><p>המילה: " + wordToGuess + "</p>";
  } else {
    document.body.innerHTML += "<p>המשחק נגמר</p><p>המילה: " + wordToGuess + "</p>";
  }
}
function chooseLetter(letter) {
  const lowerWord = wordToGuess.toLowerCase();
  const lowerLetter = letter.toLowerCase();
  let searchFrom = 0;

  if (!lowerWord.includes(lowerLetter, searchFrom)) {
    wrongGuesses++;
  } else {
    for (let i = searchFrom; i < wordToGuess.length; i++) {
      if (lowerWord.charAt(i) === lowerLetter) {
        hiddenWord =
          hiddenWord.slice(0, i) +
          wordToGuess.charAt(i) +
          hiddenWord.slice(i + 1);
      }
    }
  }
  render();
}
start();