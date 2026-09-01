import Square from './Square.jsx'

export default function Board({ squares, winningLine, onSquareClick }) {
  return (
    <div className="board">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          highlight={winningLine?.includes(i) ?? false}
          onClick={() => onSquareClick(i)}
        />
      ))}
    </div>
  )
}
