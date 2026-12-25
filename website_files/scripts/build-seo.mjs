// Build crawlable per-page HTML for the Pages deploy. Run: node scripts/build-seo.mjs <siteDir>
// GitHub Pages has no file for a clean URL like /gastroparesis, so it served 404.html
// and Google saw every article as Not found. This writes <slug>.html (Pages serves it
// at /slug with a 200) for every wiki page and section: a copy of index.html with its
// own title, description, canonical and the article pre-rendered by index.html's own
// renderMd, plus sitemap.xml and robots.txt. The SPA boots on top and re-renders.
// Output goes only into <siteDir> (the Actions deploy artifact), never the repo.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename, relative } from 'node:path';
import vm from 'node:vm';

const ORIGIN = 'https://www.digestpedia.com';
const repo = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = process.argv[2];
if (!out) { console.error('usage: build-seo.mjs <siteDir>'); process.exit(1); }

const shell = readFileSync(join(repo, 'index.html'), 'utf8');
const wikiDir = join(repo, 'KHNL-GI-Wiki/wiki');

// Pull the renderer straight out of index.html so stubs can't drift from the app.
const FNS = ['inlineRender', 'escHtml', 'unescHtml', 'jsStr', 'safeUrl', 'renderTable', 'renderList', 'renderMd', 'renderCallout'];
const src = FNS.map(fn => {
  const start = shell.indexOf(`\nfunction ${fn}(`);
  if (start === -1) throw new Error(`${fn} not found in index.html`);
  return shell.slice(start, shell.indexOf('\n}\n', start) + 3);
}).join('\n');
const sectionMeta = vm.runInNewContext('(' + shell.match(/const SECTION_META = (\{[\s\S]*?\n\});/)[1] + ')');

const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith('.md')) files.push(p);
  }
})(wikiDir);

const pages = files.map(p => {
  const text = readFileSync(p, 'utf8');
  const fmM = text.match(/^﻿?---\s*\n([\s\S]*?)\n---[ \t]*\n?/);
  const fm = {};
  if (fmM) for (const line of fmM[1].split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)/);
    if (m) fm[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  const slug = basename(p, '.md');
  return { slug, path: p, text, fm, body: fmM ? text.slice(fmM[0].length).trim() : text, title: fm.title || slug };
});

const wikiData = Object.fromEntries(pages.map(p => [p.slug, {}]));
const ctx = vm.createContext({ config: { path: 'KHNL-GI-Wiki/wiki', username: 'KHNickLeMD', repo: 'KHNL-GI-Wiki', branch: 'main' }, wikiData });
vm.runInContext(src + '\nfunction rawUrl(f){const {username,repo,branch}=config;return `https://raw.githubusercontent.com/${username}/${repo}/refs/heads/${branch}/${f}`;}', ctx);
const render = md => { ctx.__md = md; return vm.runInContext('renderMd(__md)', ctx, { timeout: 5000 }); };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => s.replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
// Lede paragraph if the page opens with one (before the first ## heading); otherwise
// the title plus the page's own top-level sections — never invented text.
const CAT = { 'disease-script': 'disease script', 'diagnostic-schema': 'diagnostic schema', 'general-procedure': 'procedure',
  'advanced-procedure': 'advanced procedure', med: 'medication', concept: 'concept', 'diagnostic-test': 'diagnostic test', source: 'guideline summary', synthesis: 'synthesis' };
function describe(p) {
  const clip = s => s.length > 160 ? s.slice(0, 157).replace(/\s+\S*$/, '') + '…' : s;
  const summary = (p.body.match(/^## Summary\s*\n([\s\S]*?)(?=\n## |$)/m) || [])[1] || '';
  for (const line of (p.body.split(/\n## /)[0] + '\n' + summary).split('\n')) {
    const t = line.trim();
    if (!t || /^(#|[-*+] |\d+\. |\||>|!\[|<|```|---)/.test(t)) continue;
    const s = plain(t);
    if (s.length >= 40) return clip(s);
  }
  const heads = [...p.body.matchAll(/^## (.+)$/gm)].map(m => plain(m[1]))
    .filter(h => !/^(contents|see also|sources|references)$/i.test(h));
  const kind = CAT[p.fm.category] ? ` (${CAT[p.fm.category]})` : '';
  return clip(`${p.title}${kind}: ${heads.join(', ') || 'GI and hepatology reference'}. Guideline-based reference for clinicians.`);
}

function replaceOnce(html, from, to) {
  if (!html.includes(from)) throw new Error(`index.html no longer contains ${from} — update build-seo.mjs`);
  return html.replace(from, () => to);
}
const DEFAULT_DESC = shell.match(/<meta name="description" content="([^"]*)">/)[1];
function stub(slug, title, desc, article) {
  const url = ORIGIN + '/' + encodeURI(slug);
  let h = shell;
  h = replaceOnce(h, '<title>Digestpedia</title>', `<title>${esc(title)} | Digestpedia</title>`);
  h = replaceOnce(h, `<link rel="canonical" href="${ORIGIN}/">`, `<link rel="canonical" href="${esc(url)}">`);
  h = replaceOnce(h, `<meta name="description" content="${DEFAULT_DESC}">`, `<meta name="description" content="${esc(desc)}">`);
  h = replaceOnce(h, `<meta property="og:title" content="Digestpedia">`, `<meta property="og:title" content="${esc(title)}">`);
  h = replaceOnce(h, `<meta property="og:description" content="${DEFAULT_DESC}">`, `<meta property="og:description" content="${esc(desc)}">`);
  h = replaceOnce(h, `<meta property="og:url" content="${ORIGIN}/">`, `<meta property="og:url" content="${esc(url)}">`);
  if (article) {
    h = replaceOnce(h, '<div id="page-view" style="display:none">', '<div id="page-view">');
    h = replaceOnce(h, '<h1 id="page-title"></h1>', `<h1 id="page-title">${esc(title)}</h1>`);
    h = replaceOnce(h, '<div id="page-body" class="md-body"></div>', `<div id="page-body" class="md-body">${article}</div>`);
  }
  writeFileSync(join(out, slug + '.html'), h);
}

// Paths the router owns (pathToView) — a wiki page with one of these slugs isn't reachable at /slug.
const SECTIONS = Object.keys(sectionMeta).map(k => ({ slug: k.replace(/^\d+-/, ''), ...sectionMeta[k] }));
const RESERVED = new Set(['about', 'how-to-use', 'graph', 'colony', 'anki', 'meetup', 'all', 'index', 'overview', ...SECTIONS.map(s => s.slug)]);
// Maintenance pages: reachable in the app, kept out of search.
const UNLISTED = new Set(['log', 'needed-sources']);

const urls = [{ loc: ORIGIN + '/', lastmod: null }];
let n = 0, fallback = 0;
for (const p of pages) {
  if (RESERVED.has(p.slug) || UNLISTED.has(p.slug)) continue;
  let article;
  try { article = render(p.body); }
  catch (e) { fallback++; article = p.body.split(/\n{2,}/).map(b => `<p>${esc(plain(b))}</p>`).join(''); }
  stub(p.slug, p.title, describe(p), article);
  urls.push({ loc: ORIGIN + '/' + encodeURI(p.slug), lastmod: /^\d{4}-\d{2}-\d{2}$/.test(p.fm.updated || '') ? p.fm.updated : null });
  n++;
}
for (const s of SECTIONS) {
  stub(s.slug, s.label, s.desc, null);
  urls.push({ loc: ORIGIN + '/' + s.slug, lastmod: null });
}
for (const [slug, title] of [['about', 'About'], ['how-to-use', 'How to Use'], ['all', 'All Pages']]) {
  stub(slug, title, DEFAULT_DESC, null);
  if (slug !== 'all') urls.push({ loc: ORIGIN + '/' + slug, lastmod: null });
}

writeFileSync(join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
// Data files for the SPA. The index (what the sidebar, home and section lists need) is the
// only one fetched at startup; pages/<slug>.md is fetched when a page is opened, and the
// bundle only for search and the graph. log.md is megabytes of maintenance notes: it stays
// openable at /log but is left out of the bundle.
const rel = p => relative(wikiDir, p.path).split('\\').join('/');
const HEAD_KEYS = ['title', 'category', 'tags', 'created', 'updated'];
const head = p => {
  const fm = p.text.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  const keep = fm ? fm[1].split('\n').filter(l => HEAD_KEYS.includes((l.match(/^(\w+):/) || [])[1])) : [];
  // Body lines the lists read: source type and stub marker.
  const lines = [/^\*Stub.*$/m, /^.*stub — to be expanded.*$/im, /^- \*\*Type:\*\*.*$/m]
    .map(re => (p.body.match(re) || [])[0]).filter(Boolean);
  return `---\n${keep.join('\n')}\n---\n${lines.join('\n')}`;
};
const search = join(out, 'website_files/search'), pageDir = join(out, 'website_files/pages');
mkdirSync(search, { recursive: true });
mkdirSync(pageDir, { recursive: true });
for (const p of pages) writeFileSync(join(pageDir, p.slug + '.md'), p.text);
writeFileSync(join(search, 'wiki-index.json'), JSON.stringify({ files: pages.map(p => ({ path: rel(p), head: head(p) })) }));
writeFileSync(join(search, 'wiki-bundle.json'), JSON.stringify({ files: pages.filter(p => p.slug !== 'log').map(p => ({ path: rel(p), text: p.text })) }));
console.log(`build-seo: ${n} page stubs (${fallback} plain-text fallbacks), ${SECTIONS.length + 3} view stubs, ${urls.length} sitemap URLs`);
