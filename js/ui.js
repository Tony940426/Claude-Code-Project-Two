function renderBoard(boardEl, board, onCellClick, lastMoveIndex) {
  boardEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.type = 'button';
    cell.dataset.index = String(i);
    const value = board[i];
    if (value) {
      cell.textContent = value;
      cell.classList.add(value === 'X' ? 'x' : 'o');
      cell.disabled = true;
      if (i === lastMoveIndex) cell.classList.add('placed');
    }
    cell.addEventListener('click', () => onCellClick(i));
    boardEl.appendChild(cell);
  }
}

function setStatus(statusEl, text) {
  statusEl.textContent = text;
}

function highlightWin(boardEl, indices) {
  for (const i of indices) {
    const cell = boardEl.querySelector(`.cell[data-index="${i}"]`);
    if (cell) cell.classList.add('win');
  }
}

function disableBoard(boardEl) {
  for (const cell of boardEl.querySelectorAll('.cell')) {
    cell.disabled = true;
  }
}
