import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Game from '../Game.jsx';
import { keepPushed, putBack } from '../flight.js';
import levels from '../levels.js';
import { STORES } from '../site.js';
import cheer from '../assets/mascot-cheer.svg';

const THEMES = ['Meadow', 'Sunrise', 'Lagoon', 'Orchard', 'Midnight', 'Ember'];
const RANKS = [
  ['Brave Kite 137', '2:39', '0 mistakes'], ['Lucky Bear 359', '6:05', '0 mistakes'], ['Calm Otter 174', '2:12', '1 mistake'],
  ['Jolly Clover 672 (you)', '2:31', '1 mistake'], ['Happy Finch 544', '4:12', '1 mistake'],
];

/** Each word on its own, so arrows can push it (flight.js). */
const Words = ({ children }) => children.split(' ').map((word, i) => (
  <Fragment key={i}>{i > 0 && ' '}<span className="word">{word}</span></Fragment>
));

const Stores = () => (
  <div className="stores">
    {Object.entries(STORES).filter(([, url]) => url).map(([name, url]) => (
      <a key={name} className="button" href={url}>Get it on {name === 'App Store' ? 'the App Store' : name}</a>
    ))}
  </div>
);

function Themes() {
  const [theme, setTheme] = useState('meadow');
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'meadow'), []); // the saved one, set by Document.jsx
  function pick(next) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* private window: it lasts until the next page */ }
  }
  return (
    <div className="swatches" role="group" aria-label="Themes">
      {THEMES.map((name) => {
        const id = name.toLowerCase();
        return (
          <button key={id} type="button" aria-pressed={theme === id} onClick={() => pick(id)}>
            <span className="swatch" data-theme={id}>
              <svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8 32V12H28V28H46" /><path className="tip" d="M54 28l-10-7v14z" /></svg>
            </span>{name}
          </button>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [game, setGame] = useState({ index: levels.findIndex((l) => l.name === 'Heart'), round: 0 });
  const [won, setWon] = useState([]);
  const play = useRef(null);
  const [messy, setMessy] = useState(false); // arrows pushed something

  function reset() {
    putBack();
    setMessy(false);
  }
  function open(next, takeFocus) {
    const index = next % levels.length;
    const draw = () => setGame({ index, round: game.round + 1, takeFocus });
    if (index === game.index) keepPushed(play.current, () => flushSync(draw)); // same level: the mess stays
    else { reset(); draw(); }
  }

  return (
    <main id="main">
      <section className="hero">
        <div className="pitch">
          <h1><Words>Can you clear it?</Words></h1>
          <p><Words>Tap an arrow and it slides out the way it points. It can only leave if nothing is in front of it. Clear every arrow to win.</Words></p>
          <p><Words>This is a real board from the game. Go on, try it.</Words></p>
          <Stores />
          <p className="where"><Words>Clearline is a puzzle game for iPhone and Android.</Words></p>
        </div>
        <div id="play" ref={play} className="game" role="group" aria-label="Play Clearline">
          <Game key={game.round} level={levels[game.index]} takeFocus={game.takeFocus}
            onPush={() => setMessy(true)} onWin={() => setWon([...won, game.index])} onNext={() => open(game.index + 1, true)} onRetry={() => open(game.index, true)} />
        </div>
      </section>

      <section id="levels" className="levels">
        <div className="words">
          <h2><Words>It starts with six arrows</Words></h2>
          <p><Words>By level 40 there are more than a hundred, wound into hexagons, hearts and stars. Every board can be solved. Pick one to play it above.</Words></p>
        </div>
        <ol className="trail">
          {levels.map(({ level, name, text }, i) => (
            <li key={level}>
              <button type="button" className={won.includes(i) ? 'won' : undefined} aria-current={i === game.index}
                onClick={() => { open(i); play.current.scrollIntoView({ block: 'center' }); }}>
                <span className="disc">{level}</span><span className="name">{name}</span><span className="count">{text.split('|').length - 1} arrows</span>
              </button>
            </li>
          ))}
        </ol>
        <svg className="hills" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
          <path className="far" d="M0 170C220 20 420 40 700 130S1200 250 1440 60V350C1120 440 860 420 620 370S200 340 0 410Z" />
          <path className="near" d="M0 290C260 180 520 200 800 280S1290 360 1440 240V350C1120 440 860 420 620 370S200 340 0 410Z" />
        </svg>
      </section>

      <section id="daily" className="daily">
        <div className="words">
          <h2><Words>One board a day, the same for everyone</Words></h2>
          <p><Words>Fewest mistakes comes first, then the fastest time. The clock starts when you first open the board and does not reset if you try again.</Words></p>
          <p><Words>You play under a name we make up for you, so nobody sees who you are.</Words></p>
        </div>
        <figure className="panel">
          <h3><Words>Rankings</Words></h3>
          <ol>
            {RANKS.map(([name, time, mistakes], i) => (
              <li key={name} className={name.endsWith('(you)') ? 'me' : undefined}><b>{i + 1}</b><span>{name}</span><span className="time">{time}<small>{mistakes}</small></span></li>
            ))}
          </ol>
          <figcaption><Words>Made-up players, to show how it looks.</Words></figcaption>
        </figure>
      </section>

      <section id="themes" className="themes">
        <div className="words">
          <h2><Words>Change the weather</Words></h2>
          <p><Words>Six themes, from a bright meadow to midnight. Two are yours from the start and coins unlock the rest. Here, tap one and the whole page changes.</Words></p>
        </div>
        <Themes />
      </section>

      <section className="calm">
        <dl>
          <div><dt><Words>Room to think</Words></dt><dd><Words>No clock on the levels, and no ad ever interrupts a board.</Words></dd></div>
          <div><dt><Words>Plays offline</Words></dt><dd><Words>On a train or a plane, the levels are all there. Only the rankings need a connection.</Words></dd></div>
          <div><dt><Words>Nothing to buy</Words></dt><dd><Words>You get coins, hints and themes by playing, never with money.</Words></dd></div>
        </dl>
      </section>

      <section className="end">
        <img src={cheer} alt="" width="190" height="190" />
        <h2><Words>Just one more level...</Words></h2>
        <Stores />
        <a className="button" href="#play">Play a board</a>
      </section>

      {messy && (
        <button type="button" className="button reset" onClick={() => {
          reset();
          (play.current.querySelector('.card .button') ?? play.current.querySelector('.arrow[tabindex="0"]'))?.focus({ preventScroll: true }); // this button goes away
        }}>Reset page</button>
      )}
    </main>
  );
}
