function findCompletingMove(board, mark) {
  for (const [a, b, c] of WIN_LINES) {
    const cells = [board[a], board[b], board[c]];
    const indices = [a, b, c];
    const markCount = cells.filter(v => v === mark).length;
    const emptyCount = cells.filter(v => v === null).length;
    if (markCount === 2 && emptyCount === 1) {
      return indices[cells.indexOf(null)];
    }
  }
  return null;
}

function pickMove(board, aiMark) {
  const opponent = aiMark === 'X' ? 'O' : 'X';

  const winNow = findCompletingMove(board, aiMark);
  if (winNow !== null) return winNow;

  const block = findCompletingMove(board, opponent);
  if (block !== null) return block;

  if (board[4] === null) return 4;

  const empty = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) empty.push(i);
  }
  return empty[Math.floor(Math.random() * empty.length)];
}
