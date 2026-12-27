// The picture for links to the home page, only in "pnpm dev". README.md says how to turn it into public/og-home.png.
import { ArrowsSvg } from '../Game.jsx';
import levels from '../levels.js';
import { Board, parse } from '../rules.js';
import logo from '../assets/clearline-horizontal-on-light.svg';

const STYLE = `
  #root { display: block; width: 1200px; height: 630px; position: relative; overflow: hidden; }
  .words { position: absolute; left: 70px; top: 62px; } .words img { height: 74px; }
  .words h1 { font-size: 118px; margin-top: 48px; } .words p { font-size: 38px !important; margin-top: 22px; }
  .board { position: absolute; right: 62px; top: 34px; height: 562px; aspect-ratio: var(--ratio); }
  .hill { position: absolute; left: 0; bottom: 0; width: 1200px; height: 150px; z-index: -1; }`;

const board = new Board(parse(levels.find((l) => l.name === 'Heart').text));

export default function Picture() {
  return (
    <>
      <style>{STYLE}</style>
      <svg className="hill" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path className="far" d="M0 60C200 0 420 10 700 60S1050 90 1200 20V150H0Z" />
        <path className="near" d="M0 110C240 60 520 70 760 110S1090 130 1200 90V150H0Z" />
      </svg>
      <div className="words"><img src={logo} alt="" /><h1>Can you<br />clear it?</h1><p>Tap an arrow. It slides out.</p></div>
      <ArrowsSvg board={board} className="board" />
    </>
  );
}
