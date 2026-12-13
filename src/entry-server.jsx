/**
 * Server entry, used only at build time by scripts/prerender.mjs to turn each
 * route into complete static HTML (content, head tags and JSON-LD), so search
 * engines and social previews get the full page without running JavaScript.
 */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { routes, getRouteMeta, SITE_URL } from './seo/meta.js';
export { renderHead } from './seo/head.js';

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Inline every Suspense boundary in place. By default React outlines large
    // boundaries into hidden divs revealed by script, which hides content from crawlers.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );

  return new Promise((resolve, reject) => {
    let html = '';
    prelude.setEncoding('utf8');
    prelude.on('data', (chunk) => (html += chunk));
    prelude.on('end', () => resolve(html));
    prelude.on('error', reject);
  });
}
