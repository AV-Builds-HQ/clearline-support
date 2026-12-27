import { MESSAGE } from './site.js';
import Home from './pages/Home.jsx';
import Support from './pages/Support.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';
import NotFound from './pages/NotFound.jsx';
import Picture from './pages/Picture.jsx';
import onLight from './assets/clearline-horizontal-on-light.svg';
import onDark from './assets/clearline-horizontal-white.svg';

const base = import.meta.env.BASE_URL;
const VIEWS = { '': Home, support: Support, privacy: Privacy, terms: Terms, 404: NotFound };
const MORE = [['', 'Home'], ['support', 'Help'], ['privacy', 'Privacy policy'], ['terms', 'Terms of use']];

export default function App({ page }) {
  if (import.meta.env.DEV && page === 'og-home') return <Picture />;
  const View = VIEWS[page];
  const here = (id) => (page === id ? 'page' : undefined);
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className="bar">
        <a className="logo" href={base} aria-label="Clearline home">
          <img className="on-light" src={onLight} alt="" /><img className="on-dark" src={onDark} alt="" />
        </a>
        <nav aria-label="Main">
          <a className="wide" href={`${base}#levels`}>Levels</a>
          <a className="wide" href={`${base}#daily`}>Daily challenge</a>
          <a className="wide" href={`${base}#themes`}>Themes</a>
          <a href={`${base}support`} aria-current={here('support')}>Help</a>
        </nav>
      </header>
      <View />
      <footer className="foot">
        <p>Clearline: Arrow Puzzle</p>
        <nav aria-label="More">
          {MORE.map(([id, name]) => <a key={id} href={base + id} aria-current={here(id)}>{name}</a>)}
          <a href={MESSAGE}>Send us a message</a>
        </nav>
      </footer>
    </>
  );
}
