import { useState } from 'react';
import Board from './Board';
import CheckWinner from '../utils/CheckWinner';

export default function TicTacToe({ size = 3 }) {
  const [board, setBoard] = useState(
    Array.from({ length: size }, () => {
      return new Array(size).fill(null);
    })
  );
  const [xNo, setxNo] = useState(true);
  const winner = CheckWinner(board, size);
  const isDraw = !winner && board.flat().every(Boolean);

  const status = isDraw
    ? 'Game Draw 🤝'
    : winner
    ? `Winner is ${winner}`
    : xNo
    ? 'Player X turn'
    : 'Player O turn';

  const handleClick = (rowNo, colNo) => {
    let deepCopyofBoard = JSON.parse(JSON.stringify(board));
    if (deepCopyofBoard[rowNo][colNo] || winner) {
      return;
    }
    deepCopyofBoard[rowNo][colNo] = xNo ? 'X' : 'O';
    setBoard(deepCopyofBoard);
    setxNo(!xNo);
  };

  const handleReset = () => {
    setBoard(
      Array.from({ length: size }, () => {
        return new Array(size).fill(null);
      })
    );
  };

  return (
    <div className="game-container">
      <h1 className="title">🎮 Tic Tac Toe</h1>

      <div className="game-card">
        <Board size={size} board={board} handleClick={handleClick} />

        <div className="status">{status}</div>

        <button onClick={handleReset} className="reset-btn">
          Reset Game
        </button>
      </div>
    </div>
  );
}
