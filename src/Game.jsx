import { useEffect, useRef, useState } from 'react';
import { Board, parse } from './rules.js';
import { EASING, distance, pushAside } from './flight.js';
import wave from './assets/mascot-wave.svg';
import cheer from './assets/mascot-cheer.svg';
import oops from './assets/mascot-oops.svg';

const HEARTS = 3, HINTS = 3;
const WAY = { '0,-1': 'up', '0,1': 'down', '-1,0': 'left', '1,0': 'right' };
const PRAISE = { 3: 'Flawless!', 2: 'Great job!', 1: 'You made it!' };

const add = (id) => (set) => new Set(set).add(id);
const without = (id) => (set) => new Set([...set].filter((x) => x !== id));

/** The board's dots and arrows. "arrowProps" adds to one arrow; null leaves it out. */
export function ArrowsSvg({ board, arrowProps = () => ({}), ...rest }) {
  const { width, height, arrows } = board;
  const dots = arrows.flatMap((a) => a.cells).map((c) => `M${c.x} ${c.y}h0`).join('');
  return (
    <svg viewBox={`-1.1 -1.1 ${width + 1.2} ${height + 1.2}`} style={{ '--ratio': (width + 1.2) / (height + 1.2) }} {...rest}>
      <path className="dots" d={dots} />
      {arrows.map((arrow, id) => {
        const props = arrowProps(id);
        return props && <Arrow key={`${id} ${props.glow ?? 0}`} arrow={arrow} reach={width + height} {...props} />;
      })}
    </svg>
  );
}

/** The arrow's line, going on past the head, so the body can follow it out along the same path. */
function track({ corners, dir }, run) {
  const [head] = corners;
  return `M${[...corners].reverse().map((c) => `${c.x} ${c.y}`).join('L')}L${head.x + dir.x * run} ${head.y + dir.y * run}`;
}

function Arrow({ arrow, reach, glow, className = '', ...rest }) {
  const { cells, dir } = arrow;
  const [head] = cells, length = cells.length - 1;
  return (
    <g className={`arrow ${className}${glow ? ' hinted' : ''}`} role="button"
      aria-label={`Arrow pointing ${WAY[`${dir.x},${dir.y}`]}, column ${head.x + 1}, row ${head.y + 1}`} {...rest}>
      <path className="line" d={track(arrow, reach)} strokeDasharray={`${length} 9999`} />
      <g><path className="tip" d="M.42 0L-.1-.32V.32Z" transform={`translate(${head.x} ${head.y}) rotate(${(Math.atan2(dir.y, dir.x) * 180) / Math.PI})`} /></g>
    </g>
  );
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Moves an arrow along its own path; "stops" are distances in cells. */
function slide(group, dir, stops, options) {
  const [line, moving] = group.children;
  line.animate(stops.map((d) => ({ strokeDashoffset: -d })), options);
  return moving.animate(stops.map((d) => ({ transform: `translate(${dir.x * d}px, ${dir.y * d}px)` })), options).finished;
}

const Icons = ({ name, lit, ...rest }) => (
  <span {...rest}>{[0, 1, 2].map((i) => <i key={i} className={`icon ${name}${i >= lit ? ' lost' : ''}`} />)}</span>
);

/** Sends an arrow off the board and out of the window. */
function fly(group, arrow, steps, onPush) {
  const { a: cell, e, f } = group.ownerSVGElement.getScreenCTM(), { cells: [at], dir } = arrow;
  const flight = { head: { x: at.x * cell + e, y: at.y * cell + f }, dir, cell, steps, length: arrow.cells.length - 1 };
  flight.far = distance(flight, { width: innerWidth, height: innerHeight });
  flight.duration = Math.min(350 + flight.far * cell * 0.6, 1600);
  group.firstChild.setAttribute('d', track(arrow, flight.far));
  if (pushAside(flight)) onPush();
  return slide(group, dir, [0, flight.far], { duration: flight.duration, easing: EASING, fill: 'forwards' });
}

/** One try at one level. Give it a new "key" to start again. */
export default function Game({ level, takeFocus, onPush, onWin, onNext, onRetry }) {
  const [board] = useState(() => new Board(parse(level.text)));
  const [left, setLeft] = useState(board.left.size); // board changes in place, this draws it again
  const [hearts, setHearts] = useState(HEARTS);
  const [hints, setHints] = useState(HINTS);
  const [coach, setCoach] = useState({ text: 'Tap an arrow that has a clear way out.', face: wave });
  const [out, setOut] = useState(new Set()); // slid off the board
  const [wrong, setWrong] = useState(new Set());
  const [blockers, setBlockers] = useState(new Set());
  const [glows, setGlows] = useState({}); // how often each arrow was hinted; a new number makes it glow again
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState(null);
  const svg = useRef(null), busy = useRef(new Set()), alive = useRef(false);

  // One stop for the Tab key; the arrow keys move between the arrows that are left.
  const stop = board.left.has(current) ? current : [...board.left][0];
  const arrowAt = (id) => svg.current.querySelector(`[data-id="${id}"]`);
  function focusOn(id) {
    setCurrent(id);
    arrowAt(id).focus({ preventScroll: true });
  }

  useEffect(() => {
    alive.current = true; // another board may be picked while an arrow still moves
    if (takeFocus) arrowAt(0).focus({ preventScroll: true });
    return () => { alive.current = false; };
  }, []);

  async function tap(id) {
    if (!board.left.has(id) || busy.current.has(id) || !hearts) return;
    const group = arrowAt(id), { free, steps, blocker } = board.check(id);
    if (free) {
      board.remove(id);
      const now = board.left.size;
      setLeft(now);
      setCoach({ text: !now ? 'You did it!' : now <= 5 ? 'Almost there, just a few left!' : 'Nice! What can move now?', face: now <= 5 ? cheer : wave });
      if (now && group === document.activeElement) focusOn([...board.left][0]);
      if (!calm()) await fly(group, board.arrows[id], steps, onPush);
      if (!alive.current) return;
      setOut(add(id));
      if (!now) { setResult('won'); onWin(); }
      return;
    }
    busy.current.add(id);
    setHearts(hearts - 1);
    setCoach({ text: hearts > 1 ? 'That one is blocked. Try another!' : 'Out of hearts.', face: oops });
    setWrong(add(id));
    setBlockers(add(blocker));
    if (!calm()) await slide(group, board.arrows[id].dir, [0, steps + 0.35, 0], { duration: 260 + steps * 30, easing: 'ease-in-out' });
    if (!alive.current) return;
    setTimeout(() => setBlockers(without(blocker)), 500);
    busy.current.delete(id);
    if (hearts === 1) setResult('lost');
  }

  function onKeyDown(e) {
    const id = Number(e.target.dataset.id);
    if (Number.isNaN(id)) return;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step) {
      const ids = [...board.left];
      if (ids.length) focusOn(ids[(ids.indexOf(id) + step + ids.length) % ids.length]);
    } else if (e.key === 'Enter' || e.key === ' ') tap(id);
    else return;
    e.preventDefault();
  }

  function onClick(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    // Fingers are wider than arrows: take the nearest one within a cell.
    let best, distance = 1.1;
    for (let x = Math.floor(p.x); x <= p.x + 1; x++)
      for (let y = Math.floor(p.y); y <= p.y + 1; y++) {
        const d = Math.hypot(x - p.x, y - p.y), id = board.at(x, y);
        if (id !== undefined && d < distance) [best, distance] = [id, d];
      }
    if (best !== undefined) tap(best);
  }

  function hint() {
    const [id] = board.free();
    if (id === undefined) return;
    setHints(hints - 1);
    setCoach({ text: 'This one can go.', face: wave });
    setGlows({ ...glows, [id]: (glows[id] ?? 0) + 1 });
    setCurrent(id);
  }

  const won = result === 'won';
  return (
    <>
      <div className="hud">
        <strong>Level {level.level}</strong>
        <Icons className="hearts" role="img" aria-label={`${hearts} of ${HEARTS} hearts left`} name="heart" lit={hearts} />
      </div>
      <div className="coach"><img src={coach.face} alt="" width="76" height="76" /><p aria-live="polite">{coach.text}</p></div>
      <div className="field">
        <ArrowsSvg ref={svg} board={board} role="group" onKeyDown={onKeyDown} onClick={onClick}
          aria-label={`Level ${level.level}, ${level.name}. Use the arrow keys to move between arrows and Enter to tap one.`}
          arrowProps={(id) => (out.has(id) ? null : {
            'data-id': id, tabIndex: id === stop ? 0 : -1, glow: glows[id],
            className: `${wrong.has(id) ? 'wrong ' : ''}${blockers.has(id) ? 'blocker' : ''}`,
          })} />
        <noscript><p>Turn on JavaScript to play the board here.</p></noscript>
        {result && (
          <div className="card">
            <img src={won ? cheer : oops} alt="" width="120" height="120" />
            <h2>{won ? 'Complete!' : 'Out of hearts'}</h2>
            {won && <Icons className="stars" aria-hidden="true" name="star" lit={hearts} />}
            <p>{won ? PRAISE[hearts] : `You cleared ${Math.round((100 * (board.arrows.length - left)) / board.arrows.length)}% of the board.`}</p>
            <button type="button" className="button" ref={focusCard} onClick={won ? onNext : onRetry}>{won ? 'Next board' : 'Try again'}</button>
          </div>
        )}
      </div>
      <div className="hud">
        <button type="button" className="button" disabled={!hints || !hearts || !left} onClick={hint}>
          <i className="icon bulb" />Hint<span className="badge">{hints}</span>
        </button>
        <span className="left"><strong>{left}</strong><span>{left === 1 ? 'arrow left' : 'arrows left'}</span></span>
      </div>
    </>
  );
}

const focusCard = (button) => button?.focus({ preventScroll: true });
