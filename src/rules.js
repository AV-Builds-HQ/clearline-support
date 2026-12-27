// The game's rules, as in Core/Board.cs: an arrow leaves along its head if nothing is in front of it.

/** Reads "W H | x,y x,y ... | ..." (corners, head first) and turns it over, because pages count y from the top. */
export function parse(text) {
  const [size, ...rest] = text.split('|').map((s) => s.trim());
  const [width, height] = size.split(' ').map(Number);
  const arrows = rest.map((part) => {
    const corners = part.split(' ').map((c) => c.split(',').map(Number)).map(([x, y]) => ({ x, y: height - 1 - y }));
    const cells = [corners[0]];
    for (const to of corners.slice(1)) {
      let at = cells.at(-1);
      while (at.x !== to.x || at.y !== to.y) {
        at = { x: at.x + Math.sign(to.x - at.x), y: at.y + Math.sign(to.y - at.y) };
        cells.push(at);
      }
    }
    return { corners, cells, dir: { x: cells[0].x - cells[1].x, y: cells[0].y - cells[1].y } };
  });
  return { width, height, arrows };
}

export class Board {
  constructor({ width, height, arrows }) {
    Object.assign(this, { width, height, arrows });
    this.left = new Set(arrows.keys());
    this.cells = new Map();
    arrows.forEach((a, id) => a.cells.forEach((c) => this.cells.set(this.key(c.x, c.y), id)));
  }

  key(x, y) { return y * this.width + x; }

  /** The arrow on this cell, or undefined. */
  at(x, y) {
    return x < 0 || y < 0 || x >= this.width || y >= this.height ? undefined : this.cells.get(this.key(x, y));
  }

  /** Free cells in front of the arrow, and the arrow in its way if there is one. */
  check(id) {
    const { cells: [head], dir } = this.arrows[id];
    let steps = 0;
    for (let x = head.x + dir.x, y = head.y + dir.y; x >= 0 && y >= 0 && x < this.width && y < this.height; x += dir.x, y += dir.y) {
      const blocker = this.at(x, y);
      if (blocker !== undefined) return { free: false, steps, blocker };
      steps++;
    }
    return { free: true, steps };
  }

  remove(id) {
    this.left.delete(id);
    for (const c of this.arrows[id].cells) this.cells.delete(this.key(c.x, c.y));
  }

  free() { return [...this.left].filter((id) => this.check(id).free); }
}
