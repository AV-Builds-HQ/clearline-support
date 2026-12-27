// The whole page as the browser first gets it. Runs in "pnpm dev" and at build time (vite.config.js), never in the browser.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { FAQ } from './faq.js';
import { PAGES, SITE, STORES, address } from './site.js';

const FACTS = {
  '': {
    '@type': ['VideoGame', 'MobileApplication'], name: 'Clearline: Arrow Puzzle', alternateName: 'Clearline',
    description: PAGES[''].description, url: SITE, image: SITE + 'og-home.png', genre: 'Puzzle',
    applicationCategory: 'GameApplication', operatingSystem: 'iOS, Android', playMode: 'SinglePlayer', inLanguage: 'en',
    sameAs: Object.values(STORES).filter(Boolean),
  },
  support: {
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  },
};

// Before the first paint, so a saved theme does not flash.
const THEME = "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'meadow'}catch{}";

function Document({ page, script, styles }) {
  const { title, description, image = 'og.png', imageAlt = 'Clearline. Tap an arrow. It slides out.', hidden } = PAGES[page] ?? { title: page, hidden: true };
  const base = import.meta.env.BASE_URL;
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        {hidden ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={address(page)} />}
        <meta name="theme-color" content="#1F8A43" />
        <link rel="icon" href={`${base}favicon.ico`} sizes="32x32" />
        <link rel="icon" href={`${base}icon.svg`} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={`${base}apple-touch-icon.png`} />
        <link rel="manifest" href={`${base}site.webmanifest`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Clearline" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={address(page)} />
        <meta property="og:image" content={SITE + image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        {FACTS[page] && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...FACTS[page] }).replaceAll('<', '\\u003c') }} />}
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        {styles.map((href) => <link key={href} rel="stylesheet" href={href} />)}
        <script type="module" src={script} />
      </head>
      <body>
        <div id="root" data-page={page}><App page={page} /></div>
      </body>
    </html>
  );
}

export const render = (props) => `<!doctype html>${renderToString(<Document {...props} />)}`;
