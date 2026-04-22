const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

class Game {
  constructor() {
    this.reset();
  }

  reset() {
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.winningLine = null;
    this.over = false;
  }

  availableMoves() {
    const moves = [];
    for (let i = 0; i < 9; i++) {
      if (this.board[i] === null) moves.push(i);
    }
    return moves;
  }

  makeMove(index) {
    if (this.over || this.board[index] !== null) {
      return { valid: false, winner: null, draw: false };
    }
    this.board[index] = this.currentPlayer;
    const win = this.findWinner();
    if (win) {
      this.winningLine = win.line;
      this.over = true;
      return { valid: true, winner: win.player, draw: false };
    }
    if (this.availableMoves().length === 0) {
      this.over = true;
      return { valid: true, winner: null, draw: true };
    }
    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    return { valid: true, winner: null, draw: false };
  }

  findWinner() {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      const v = this.board[a];
      if (v && v === this.board[b] && v === this.board[c]) {
        return { player: v, line };
      }
    }
    return null;
  }
}
