import { useState } from 'react'
import Board from './Board.jsx'
import { calculateWinner } from './winner.js'

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const { winner, line } = calculateWinner(squares)
  const isDraw = !winner && squares.every(Boolean)

  function handleClick(i) {
    if (squares[i] || winner) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)
    setXIsNext(!xIsNext)
  }

  function restart() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  let status
  if (winner) status = `Winner: ${winner}`
  else if (isDraw) status = 'Draw'
  else status = `Next player: ${xIsNext ? 'X' : 'O'}`

  return (
    <main className="game">
      <h1>Tic Tac Toe</h1>
      <p className="status">{status}</p>
      <Board squares={squares} winningLine={line} onSquareClick={handleClick} />
      <button className="restart" onClick={restart}>
        Restart
      </button>
    </main>
  )
}
