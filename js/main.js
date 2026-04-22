const HUMAN = 'X';
const AI = 'O';

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const modeEl = document.getElementById('mode');
const resetEl = document.getElementById('reset');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');

const game = new Game();
const score = { X: 0, O: 0, draw: 0 };
let lastMoveIndex = null;
let lastWinnerCounted = false;

function turnText() {
  if (modeEl.value === 'vs-ai') {
    return game.currentPlayer === HUMAN ? 'Your turn (X)' : 'Computer thinking…';
  }
  return `Player ${game.currentPlayer}'s turn`;
}

function refresh() {
  renderBoard(boardEl, game.board, handleCellClick, lastMoveIndex);
  if (game.over) {
    if (game.winningLine) highlightWin(boardEl, game.winningLine);
    disableBoard(boardEl);
  }
}

function updateScoreboard() {
  scoreXEl.textContent = String(score.X);
  scoreOEl.textContent = String(score.O);
  scoreDrawEl.textContent = String(score.draw);
}

function announce(result) {
  if (result.winner) {
    if (!lastWinnerCounted) {
      score[result.winner]++;
      lastWinnerCounted = true;
      updateScoreboard();
    }
    if (modeEl.value === 'vs-ai') {
      setStatus(statusEl, result.winner === HUMAN ? 'You win!' : 'Computer wins.');
    } else {
      setStatus(statusEl, `Player ${result.winner} wins!`);
    }
  } else if (result.draw) {
    if (!lastWinnerCounted) {
      score.draw++;
      lastWinnerCounted = true;
      updateScoreboard();
    }
    setStatus(statusEl, "It's a draw.");
  } else {
    setStatus(statusEl, turnText());
  }
}

function handleCellClick(index) {
  if (game.over) return;
  if (modeEl.value === 'vs-ai' && game.currentPlayer !== HUMAN) return;

  const result = game.makeMove(index);
  if (!result.valid) return;
  lastMoveIndex = index;
  refresh();
  announce(result);

  if (!game.over && modeEl.value === 'vs-ai' && game.currentPlayer === AI) {
    setTimeout(takeAITurn, 350);
  }
}

function takeAITurn() {
  if (game.over) return;
  const move = pickMove(game.board, AI);
  const result = game.makeMove(move);
  lastMoveIndex = move;
  refresh();
  announce(result);
}

function newGame() {
  game.reset();
  lastMoveIndex = null;
  lastWinnerCounted = false;
  refresh();
  setStatus(statusEl, turnText());
}

modeEl.addEventListener('change', newGame);
resetEl.addEventListener('click', newGame);

updateScoreboard();
newGame();
