import assert from "node:assert/strict";
import test from "node:test";
import {
  chooseMove,
  initialGame,
  kingTurn,
  result,
  updateGame,
} from "../src/lib/noughts";

test("Every reachable board has a legal turn or a final score", () => {
  const seen = new Set<string>();
  function visit(game: typeof initialGame) {
    const { board, score } = game;
    const key = board.join(".");
    if (seen.has(key)) return;
    seen.add(key);
    const winner = result(board).winner;
    const move = chooseMove(board);
    if (winner) {
      assert.equal(move, null);
      assert.equal(score[winner], 1);
      assert.equal(score.X + score.O + score.draw, 1);
      assert.equal(updateGame(game, { type: "play", cell: 0 }), game);
      assert.equal(updateGame(game, { type: "finish" }), game);
      assert.deepEqual(updateGame(game, { type: "restart" }), {
        ...initialGame,
        score,
      });
      return;
    }
    assert.ok(move !== null && board[move] === "");
    const king = kingTurn(board);
    for (let cell = 0; cell < 9; cell++) {
      const play = updateGame(game, { type: "play", cell });
      const sketch = updateGame(game, { type: "sketch", cell });
      if (board[cell]) {
        assert.equal(play, game);
        assert.equal(sketch, game);
        continue;
      }
      if (king) {
        assert.equal(play, game);
        assert.equal(sketch.board, board);
        assert.equal(sketch.drawing, cell);
        assert.equal(updateGame(sketch, { type: "play", cell }), sketch);
        visit(updateGame(sketch, { type: "finish" }));
      } else {
        assert.equal(sketch, game);
        visit(play);
      }
    }
  }
  visit(initialGame);
  assert.equal(seen.size, 5478);
});

test("Little King finishes a line before blocking and takes an open centre", () => {
  assert.equal(chooseMove(["X", "X", "", "O", "O", "", "X", "", ""]), 5);
  assert.equal(chooseMove(["X", "X", "", "", "O", "", "", "", ""]), 2);
  assert.equal(chooseMove(["X", "", "", "", "", "", "", "", ""]), 4);
});
test("Restart discards unfinished ink", () => {
  const first = updateGame(initialGame, { type: "play", cell: 0 });
  const drawing = updateGame(first, { type: "sketch", cell: 4 });
  const reset = updateGame(drawing, { type: "restart" });
  assert.deepEqual(updateGame(reset, { type: "finish" }), initialGame);
});
