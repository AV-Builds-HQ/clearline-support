// An arrow that leaves the board flies on to the edge of the window and pushes aside what is in its way.
// Pushed things stay there, as inline "translate" and "rotate" styles, until putBack().

const LOOSE = '.word, .logo, .bar nav a, .hud > *, .coach, .stores a, .trail button, .panel li, .swatches button, .end > *:not(h2), .foot a, .foot p';
const FURTHEST = 72; // px: wide things only step aside a little, and the arrow passes over them

/** How far, in cells, until the whole arrow is out of the window. "head" is where its head is now, in px. */
export function distance({ head, dir, cell, steps, length }, { width, height }) {
  const edge = dir.x > 0 ? width - head.x : dir.x < 0 ? head.x : dir.y > 0 ? height - head.y : head.y;
  return Math.max(edge / cell, steps) + length + 1;
}

/** Where and when (ms) a thing has to make way, or null if the arrow misses it. */
export function shove(box, { head, dir, cell, far, duration }) {
  const flat = dir.x !== 0, forward = dir.x + dir.y;
  const lane = flat ? head.y : head.x, half = cell * 0.4 + 4;
  const [low, high] = flat ? [box.top, box.bottom] : [box.left, box.right];
  if (high <= lane - half || low >= lane + half) return null;
  const ends = (flat ? [box.left - head.x, box.right - head.x] : [box.top - head.y, box.bottom - head.y]).map((d) => d * forward);
  const near = Math.min(...ends);
  if (near < 0 || near > far * cell) return null;
  const after = (low + high) / 2 >= lane;
  const aside = Math.min(after ? lane + half - low : high - lane + half, FURTHEST) * (after ? 1 : -1);
  const along = 14 * forward;
  // The arrow's easing is time squared, so the time is the square root of the way.
  const when = duration * Math.sqrt(Math.max(0, near - cell / 2) / (far * cell));
  return { x: flat ? along : aside, y: flat ? aside : along, turn: (flat ? 1 : -1) * forward * (after ? -4 : 4), when };
}

/** Exactly time squared, which shove() counts on. */
export const EASING = 'cubic-bezier(.3333, 0, .6667, .3333)';

/** Pushes everything in the arrow's way. Returns whether it hit anything. */
export function pushAside(flight) {
  let hit = false;
  for (const thing of document.querySelectorAll(LOOSE)) {
    const box = thing.getBoundingClientRect();
    if (!box.width || box.bottom < 0 || box.top > innerHeight) continue;
    const push = shove(box, flight);
    if (!push) continue;
    hit = true;
    if (thing.matches('.word')) thing.style.display = 'inline-block'; // inline text cannot be moved
    const turn = thing.offsetWidth > 200 ? push.turn / 4 : push.turn;
    // "add": several arrows can push the same thing, one on top of the other.
    const move = thing.animate({ translate: ['0px 0px', `${push.x}px ${push.y}px`], rotate: ['0deg', `${turn}deg`] },
      { id: 'push', delay: push.when, duration: 260, easing: 'cubic-bezier(.2, 1.5, .5, 1)', composite: 'add', fill: 'forwards' });
    move.onfinish = () => {
      const [x = 0, y = 0] = thing.style.translate.split(' ').map(parseFloat).filter(Number.isFinite);
      thing.style.translate = `${x + push.x}px ${y + push.y}px`;
      thing.style.rotate = `${(parseFloat(thing.style.rotate) || 0) + turn}deg`;
      move.cancel();
    };
  }
  return hit;
}

/** Everything goes back to its place. */
export function putBack() {
  for (const thing of document.querySelectorAll(LOOSE)) {
    const pushes = thing.getAnimations().filter((a) => a.id === 'push');
    if (!pushes.length && !thing.style.translate) continue;
    const { translate, rotate } = getComputedStyle(thing);
    for (const push of pushes) push.cancel();
    thing.style.translate = thing.style.rotate = '';
    thing.animate({ translate: [translate, '0px 0px'], rotate: [rotate, '0deg'] }, { duration: 600, easing: 'cubic-bezier(.3, 1.4, .5, 1)' });
  }
}

/** Draws the board again and leaves the pushed things around it where they were. */
export function keepPushed(root, redraw) {
  const things = () => [...root.querySelectorAll('.hud > *, .coach')];
  const places = things().map((t) => [t.style.translate, t.style.rotate]);
  redraw();
  things().forEach((t, i) => { [t.style.translate, t.style.rotate] = places[i]; });
}
