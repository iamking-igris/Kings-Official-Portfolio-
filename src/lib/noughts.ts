export type Cell = "X" | "O" | "";
const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function result(board: Cell[]) {
  const line = lines.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
  );
  const winner = line ? board[line[0]] : board.includes("") ? "" : "draw";
  return { line, winner } as const;
}

// Win or defend in one move. Leave room for a visitor to outsmart him with a fork.
export function chooseMove(board: Cell[]) {
  if (result(board).winner) return null;
  for (const mark of ["O", "X"]) {
    for (const line of lines) {
      const gap = line.find((i) => !board[i]);
      if (
        gap !== undefined &&
        line.filter((i) => board[i] === mark).length === 2
      )
        return gap;
    }
  }
  if (!board[4]) return 4;
  const corners = [0, 2, 6, 8].filter((i) => !board[i]);
  const options = corners.length
    ? corners
    : [1, 3, 5, 7].filter((i) => !board[i]);
  return options[Math.floor(Math.random() * options.length)];
}

export const initialGame = {
  board: Array<Cell>(9).fill(""),
  drawing: null as number | null,
  score: { X: 0, O: 0, draw: 0 },
};
type Game = typeof initialGame;
type Action =
  | { type: "play" | "sketch"; cell: number }
  | { type: "finish" }
  | { type: "restart" };

export function kingTurn(board: Cell[]) {
  return board.filter(Boolean).length % 2 === 1 && !result(board).winner;
}

export function updateGame(state: Game, action: Action): Game {
  const { board, score, drawing } = state;
  if (action.type === "restart") return { ...initialGame, score };
  if (result(board).winner) return state;
  const cell = action.type === "finish" ? drawing : action.cell;
  if (cell === null || board[cell] !== "") return state;
  if (action.type === "sketch") {
    return kingTurn(board) && drawing === null
      ? { ...state, drawing: cell }
      : state;
  }
  if (kingTurn(board) !== (action.type === "finish")) return state;
  const next = board.slice();
  next[cell] = action.type === "play" ? "X" : "O";
  const { winner } = result(next);
  return {
    board: next,
    drawing: null,
    score: winner ? { ...score, [winner]: score[winner] + 1 } : score,
  };
}
