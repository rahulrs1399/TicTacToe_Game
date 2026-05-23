export default function Board({ size, board, handleClick }) {
  return (
    <div
      className="board"
      style={{ gridTemplateColumns: `repeat(${size}, 100px)` }}
    >
      {board.map((row, rowNo) =>
        row.map((cell, colNo) => (
          <div
            key={`${rowNo}-${colNo}`}
            onClick={() => handleClick(rowNo, colNo)}
            className={`cell ${cell === 'X' ? 'x-cell' : ''} ${
              cell === 'O' ? 'o-cell' : ''
            }`}
          >
            {cell}
          </div>
        ))
      )}
    </div>
  );
}
