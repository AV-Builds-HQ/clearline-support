import test from 'node:test';
import assert from 'node:assert/strict';
import levels from '../src/levels.js';
import { Board, parse } from '../src/rules.js';

for (const { level, name, text } of levels) {
  test(`level ${level}, ${name}, can be cleared and has blocked arrows`, () => {
    const board = new Board(parse(text));
    const start = board.free().length;
    assert.ok(start > 0 && start < board.arrows.length);
    while (board.left.size) {
      const [id] = board.free();
      assert.notEqual(id, undefined, 'stuck');
      board.remove(id);
    }
    assert.equal(board.cells.size, 0);
  });
}

test('an arrow stops at the one in its way', () => {
  // Both point right on one row: 0 is behind 1, with one empty cell between.
  const board = new Board(parse('8 1 | 1,0 0,0 | 4,0 3,0'));
  assert.deepEqual(board.check(0), { free: false, steps: 1, blocker: 1 });
  assert.deepEqual(board.check(1), { free: true, steps: 3 });
  board.remove(1);
  assert.deepEqual(board.check(0), { free: true, steps: 6 });
});
