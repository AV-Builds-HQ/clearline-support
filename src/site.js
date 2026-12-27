// The site's address, store links, and what search engines and link previews are told about each page.

/** Where the site lives. */
export const SITE = 'https://clearline.gumflow.com/';

/** Store pages. A button appears for each address that is filled in. */
export const STORES = { 'App Store': '', 'Google Play': '' };

export const MESSAGE = 'https://github.com/AV-Builds-HQ/clearline-support/issues/new';

/** Each page by its address after the "/"; the home page has none. */
export const PAGES = {
  '': {
    title: 'Clearline: Arrow Puzzle, a calm game about finding the way out',
    description: 'Tap an arrow and it slides out, if nothing is in its way. Clear hearts, stars and rings packed with arrows. Play a real board right here.',
    image: 'og-home.png', imageAlt: 'A heart made of winding arrows beside the words: Can you clear it?',
  },
  support: {
    title: 'Help with Clearline',
    description: 'How to play Clearline, earn coins and hints, move your progress to a new phone, join the daily rankings and delete your data.',
  },
  privacy: {
    title: 'Clearline privacy policy',
    description: 'What Clearline keeps about you, what other players can see, and how to delete it.',
  },
  terms: {
    title: 'Clearline terms of use',
    description: 'The terms for playing Clearline: Arrow Puzzle.',
  },
  404: { title: 'Page not found, Clearline', description: 'This page is not here.', hidden: true },
};

export const address = (page) => SITE + page;

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).filter((p) => !PAGES[p].hidden).map((p) => `  <url><loc>${address(p)}</loc></url>`).join('\n')}
</urlset>
`;
export const robots = () => `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`;
