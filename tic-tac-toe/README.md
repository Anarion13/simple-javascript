# Tic Tac Toe (React)

Two-player tic tac toe built with React 18 and Vite.

## Run

```bash
cd tic-tac-toe
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/Game.jsx` — game state (board, turn), status text, restart
- `src/Board.jsx` — 3x3 grid
- `src/Square.jsx` — single cell button
- `src/winner.js` — winner detection, returns the winning line for highlighting
