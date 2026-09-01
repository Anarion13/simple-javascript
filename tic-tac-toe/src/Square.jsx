export default function Square({ value, highlight, onClick }) {
  return (
    <button
      className={`square${highlight ? ' square--win' : ''}`}
      onClick={onClick}
      disabled={value !== null}
      aria-label={value ? `Square taken by ${value}` : 'Empty square'}
    >
      {value}
    </button>
  )
}
