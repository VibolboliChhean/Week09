// Secret code for the game.
const SECRET_CODE = 2359;
const MAX_ATTEMPTS = 3;
let attemptsLeft = MAX_ATTEMPTS;

const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");
const checkButton = document.getElementById("checkButton");
const tryAgainButton = document.getElementById("tryAgainButton");
const passwordInput = document.getElementById("passwordInput");
const instructionLabel = document.getElementById("instructionLabel");

function hide(element) { element.style.display = "none"; }
function show(element) { element.style.display = "block"; }

function showGame() {
  attemptsLeft = MAX_ATTEMPTS;
  passwordInput.value = "";
  passwordInput.disabled = false;
  checkButton.disabled = false;
  instructionLabel.textContent = `Enter your code (You can try ${attemptsLeft} times only!)`;
  instructionLabel.classList.remove("error");
  show(passwordView);
  hide(lostView);
  hide(wonView);
  passwordInput.focus();
}

function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);
}

function handleCheck() {
  const enteredCode = passwordInput.value.trim();
  if (enteredCode === "") {
    instructionLabel.textContent = "Please enter a code.";
    instructionLabel.classList.add("error");
    return;
  }

  if (enteredCode === String(SECRET_CODE)) {
    showWin();
    return;
  }

  attemptsLeft -= 1;
  passwordInput.value = "";
  if (attemptsLeft <= 0) {
    showLost();
  } else {
    instructionLabel.textContent = `Wrong code! ${attemptsLeft} attempt(s) left.`;
    instructionLabel.classList.add("error");
    passwordInput.focus();
  }
}

checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);
passwordInput.addEventListener("keydown", event => {
  if (event.key === "Enter") handleCheck();
});

// Start the game in its initial state.
showGame();
