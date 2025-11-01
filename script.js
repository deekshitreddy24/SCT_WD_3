const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let mode = "";

function createBoard() {
  boardElement.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleCellClick);
    boardElement.appendChild(cell);
  }
}

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
  gameActive = true;
  statusElement.textContent =
    mode === "computer" ? "You (X) vs Computer (O)" : "Player X's turn";
}

function handleCellClick(event) {
  const index = event.target.dataset.index;
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;
  event.target.classList.add("taken");

  if (checkWin()) {
    statusElement.textContent = `${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusElement.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (mode === "player") {
    statusElement.textContent = `Player ${currentPlayer}'s turn`;
  } else if (mode === "computer" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  const emptyCells = board
    .map((val, i) => (val === "" ? i : null))
    .filter(v => v !== null);
  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  const cell = document.querySelector(`.cell[data-index='${randomIndex}']`);
  board[randomIndex] = "O";
  cell.textContent = "O";
  cell.classList.add("taken");

  if (checkWin()) {
    statusElement.textContent = "Computer Wins! 🤖";
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusElement.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = "X";
  statusElement.textContent = "Your turn!";
}

function checkWin() {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = mode !== "";
  statusElement.textContent = mode
    ? mode === "computer"
      ? "You (X) vs Computer (O)"
      : "Player X's turn"
    : "Choose Mode to Start!";
  createBoard();
}

createBoard();
