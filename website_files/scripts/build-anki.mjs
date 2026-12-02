#!/usr/bin/env node
// Export KHNL-GI-Wiki/cards/**.md to one Anki-importable TSV.
//   node build-anki.mjs         → writes KHNL-GI-Wiki/cards/dist/khnl-gi-wiki.txt
//   node build-anki.mjs --test
//
// The #guid column is the whole point: re-importing an edited file updates notes
// in place, so review scheduling survives a reword.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'KHNL-GI-Wiki')
const SITE = 'https://www.digestpedia.com'

// Cards live OUTSIDE the repo, in the Nextcloud folder beside raw/ — they sync to the server and
// are shared by link, not by git, so releasing cards stays a deliberate act. Keep them out of
// raw/ itself: the lint cron rsyncs raw/ into the repo and commits it.
const CARDS_DIRS = [
  process.env.CARDS_DIR,
  '/Users/nickel/Desktop/KHNL Drive/##3Resources/#KHNL GI Wiki/cards',
  '/mnt/LeStorage/Drive/KHNL/##3Resources/#KHNL GI Wiki/cards'
].filter(Boolean)
const CAPS = { words: 40, bullets: 5, bulletWords: 12, clozes: 3 }

// ponytail: acronym fixups only; add entries when a deck name reads wrong
const ACRONYMS = { and: 'and', non: 'non', vs: 'vs', glp1: 'GLP-1', tg18: 'TG18',
  aasld: 'AASLD', acg: 'ACG', acr: 'ACR', aga: 'AGA', asge: 'ASGE', ct: 'CT', mri: 'MRI', li: 'LI', rads: 'RADS', ast: 'AST', asccp: 'ASCCP', apa: 'APA', acpo: 'ACPO', aclf: 'ACLF', afs: 'AFS', ald: 'ALD', alf: 'ALF', ai: 'AI', aki: 'AKI', bts: 'BTS', bmmrd: 'BMMRD', cag: 'CAG', cdiff: 'C. diff', chb: 'CHB', chs: 'CHS', cpu: 'CPU', crc: 'CRC', cvs: 'CVS', cd: 'CD', daa: 'DAA', dgbi: 'DGBI', dili: 'DILI', eet: 'EET', egd: 'EGD', egj: 'EGJ', emr: 'EMR', eoe: 'EOE', epi: 'EPI', ercp: 'ERCP', esd: 'ESD', esg: 'ESG', esge: 'ESGE', ebmt: 'EBMT', eus: 'EUS', fap: 'FAP', fit: 'FIT', flip: 'FLIP', fmt: 'FMT', fna: 'FNA', ge: 'GE', gerd: 'GERD', gi: 'GI', gist: 'GIST', goo: 'GOO', gpoem: 'GPOEM', hbv: 'HBV', hcc: 'HCC', hcv: 'HCV', heds: 'HEDS', hp: 'H. pylori', hrm: 'HRM', hrs: 'HRS', htn: 'HTN', ibd: 'IBD', ibs: 'IBS', ici: 'ICI', ida: 'IDA', idsa: 'IDSA', ioibd: 'IOIBD', lgib: 'LGIB', lprd: 'LPRD', masld: 'MASLD', mash: 'MASH', nafld: 'NAFLD', nccn: 'NCCN', nejm: 'NEJM', net: 'NET', nilda: 'NILDA', nvugib: 'NVUGIB', pbc: 'PBC', pcab: 'PCAB', pep: 'PEP', poem: 'POEM', ppg: 'PPG', ppi: 'PPI', psc: 'PSC', pud: 'PUD', pvt: 'PVT', sages: 'SAGES', sbp: 'SBP', sibo: 'SIBO', svr: 'SVR', tips: 'TIPS', uc: 'UC', ueg: 'UEG', esnm: 'ESNM', vi: 'VI', ugib: 'UGIB', usmstf: 'USMSTF', uspg: 'USPG' }

const guidOf = (page, id) => createHash('sha1').update(page + id).digest('hex').slice(0, 16)

const walk = dir => readdirSync(dir).flatMap(f => {
  const p = join(dir, f)
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []
}).sort()

const frontmatter = src => {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) return [{}, src]
  const fm = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^["'\[]|["'\]]$/g, '')
  }
  return [fm, src.slice(m[0].length)]
}

// The deck tree is the website's sidebar: same sections, same order, same labels. They are read
// out of index.html (SECTION_ORDER / SECTION_META / SUBSECTION_LABELS) so the two can't drift.
// Anki sorts decks A–Z, so each section is numbered by its sidebar position.
const siteNav = () => {
  const html = readFileSync(join(ROOT, '..', 'index.html'), 'utf8')
  const grab = name => {
    const m = html.match(new RegExp(`const ${name} = ([\\[{][\\s\\S]*?[\\]}]);\\n`))
    if (!m) throw new Error(`index.html: const ${name} not found`)
    return Function(`return ${m[1]}`)()
  }
  return { order: grab('SECTION_ORDER'), meta: grab('SECTION_META'), labels: grab('SUBSECTION_LABELS') }
}

export function deckOf (page, title, nav) {
  const [sec, ...subs] = page.split('/').slice(0, -1)
  const n = nav.order.indexOf(sec)
  if (n < 0 || !nav.meta[sec]) throw new Error(`${page}: section ${sec} is not in the site sidebar`)
  // same fallback the sidebar uses for a folder with no label
  const sub = k => nav.labels[k] ?? k.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  return ['Digestpedia Anki', `${n + 1}. ${nav.meta[sec].label}`, ...subs.map(sub), title].join('::')
}

const titleCase = (s, keepNum) => (keepNum && /^\d+-/.test(s) ? s.match(/^\d+/)[0] + '. ' : '')
  + s.replace(/^\d+-/, '').split('-')
    .map(w => ACRONYMS[w] ?? w[0].toUpperCase() + w.slice(1)).join(' ')

export // Footer reads as a citation — "AGA 2025 CRC Endoscopic Resection", not a bare "AGA 2025".
// The topic is already in the slug, so no need to open the source page for it.
const srcLabel = s => {
  const parts = s.split('-')
  const y = parts.findIndex(p => /^\d{4}$/.test(p))
  const org = (y < 0 ? parts : parts.slice(0, y)).map(o => ACRONYMS[o] ?? titleCase(o)).join('/')
  return y < 0 ? org : [org, parts[y], ...parts.slice(y + 1).map(w => titleCase(w))].join(' ')
}

// Strip cloze wrappers, hints, and HTML so length caps measure what you actually read.
// {{c1::answer::hint}} shows as either the answer or the hint, never both — count the answer.
const plain = t => t.replace(/\{\{c\d+::(.*?)(?:::.*?)?\}\}/g, '$1').replace(/<[^>]*>/g, ' ')
const wordCount = t => plain(t).split(/\s+/).filter(Boolean).length

// The h2/h3 ids the site gives a page's headings (index.html buildPageTOC): rendered text,
// lowercased, [^\w\s-] dropped, spaces → '-', 60 chars, repeats suffixed -2, -3…
export function headingIds (md) {
  const seen = {}
  const ids = []
  let fence = false
  for (const line of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue }
    const h = !fence && line.match(/^#{2,3}\s+(.*?)\s*#*\s*$/)
    if (!h) continue
    const text = h[1]
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]*>/g, '').replace(/[*`]/g, '')
    let id = text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 60)
    if (!id) id = 'h-' + ids.length
    if (seen[id]) { seen[id]++; id = id + '-' + seen[id] } else seen[id] = 1
    ids.push(id)
  }
  return ids
}

export function parse (src, page) {
  const notes = []
  let section = 'active'
  for (const raw of src.split(/\n\s*\n/)) {
    const lines = raw.split('\n').filter(l => l.trim())
    if (!lines.length) continue
    if (/^#\s*Retired/i.test(lines[0])) { section = 'retired'; lines.shift() }
    else if (/^#\s*Draft/i.test(lines[0])) { section = 'draft'; lines.shift() }
    if (!lines.length) continue
    // Optional {also:slug,slug} = pages a merged duplicate came from (2026-10-22); footer names them.
    // Optional {at:heading-id} = the page section the fact lives in (2026-11-07); the footer's page
    // link jumps there. {at:-} = judged, no single section — link the page top.
    const m = lines[0].match(/^\[([0-9a-f]{6})\]\{([a-z0-9-]+)\}((?:\{(?:also:[a-z0-9,-]+|at:[a-z0-9_-]+)\})*)\s*/)
    if (!m) throw new Error(`${page}: block must start with [id]{source-slug} — ${lines[0].slice(0, 50)}`)
    lines[0] = lines[0].slice(m[0].length)
    const also = m[3].match(/\{also:([a-z0-9,-]+)\}/)
    const at = m[3].match(/\{at:([a-z0-9_-]+)\}/)
    notes.push({
      id: m[1],
      source: m[2],
      also: also ? also[1].split(',') : [],
      at: at ? at[1] : null,
      section,
      text: lines.filter(l => !l.startsWith('>')),
      extra: lines.filter(l => l.startsWith('>')).map(l => l.replace(/^>\s?/, ''))
    })
  }
  return notes
}

export function lint (note, page) {
  const errs = []
  const text = note.text.join(' ')
  const bullets = note.text.filter(l => l.trim().startsWith('- '))
  if (wordCount(text) > CAPS.words) errs.push(`${wordCount(text)} words (max ${CAPS.words})`)
  if (bullets.length > CAPS.bullets) errs.push(`${bullets.length} bullets (max ${CAPS.bullets})`)
  for (const b of bullets) {
    if (wordCount(b) > CAPS.bulletWords) errs.push(`bullet ${wordCount(b)} words: ${plain(b).trim().slice(0, 40)}`)
  }
  if (!/\{\{c\d+::/.test(text) && note.section === 'active') errs.push('no cloze')
  // each distinct cN is its own Anki card, so the cap is on numbers, not cloze count
  const clozes = new Set(text.match(/\{\{c\d+::/g)).size
  if (clozes > CAPS.clozes && note.section !== 'retired') errs.push(`${clozes} cloze numbers (max ${CAPS.clozes})`)
  return errs.map(e => `${page} [${note.id}]: ${e}`)
}

const tsv = s => s.replace(/\t/g, ' ').replace(/\n/g, '<br>')

// Rule sits above everything on the back, extra notes included — not just the source line.
const backExtra = (extra, footer) => '<hr>' + (extra ? extra + '<br>' : '') + footer

function main () {
  const cardsDir = CARDS_DIRS.find(existsSync)
  if (!cardsDir) {
    process.stderr.write(`no cards dir found; set CARDS_DIR. Tried:\n${CARDS_DIRS.join('\n')}\n`)
    process.exit(1)
  }
  const rows = []
  const notes = []   // same rows as JSON, plus where each card lives — anki-sync.py reads this
  const problems = []
  const seen = new Set()
  const nav = siteNav()
  const titles = Object.fromEntries(walk(join(ROOT, 'wiki')).map(f =>
    [f.split('/').pop().replace(/\.md$/, ''), frontmatter(readFileSync(f, 'utf8'))[0].title]))

  for (const file of walk(cardsDir)) {
    const [fm, body] = frontmatter(readFileSync(file, 'utf8'))
    const page = fm.page
    if (!page) throw new Error(`${file}: frontmatter missing 'page:'`)

    const wikiFile = join(ROOT, 'wiki', page)
    if (!existsSync(wikiFile)) throw new Error(`${file}: page not found — ${page}`)
    const [pageFm, pageBody] = frontmatter(readFileSync(wikiFile, 'utf8'))
    const anchors = new Set(headingIds(pageBody))
    if (fm.page_updated !== pageFm.updated) {
      problems.push(`${page}: cards stale (page ${pageFm.updated}, cards ${fm.page_updated})`)
    }

    const slug = page.split('/').pop().replace(/\.md$/, '')
    const deck = deckOf(page, pageFm.title, nav)
    // Tags link related topics across the deck tree (GI::Organs::Colon::ColorectalPolyps …) —
    // Nick's own tree, written per file. Section and page are the deck, so they aren't tags.
    const pageTags = (fm.tags || '').split(/\s+/).filter(Boolean)
    if (!pageTags.length) problems.push(`${page}: frontmatter missing 'tags:'`)
    // One source per card, not the page's whole source list — 7 slugs on every card was
    // noise. Which guideline said it is the useful bit, especially where they disagree.
    const footerFor = (src, also, at) => `<small><a href="${SITE}/${slug}${at && at !== '-' ? '#' + at : ''}">${pageFm.title}</a>`
      + also.map(s => ` · <a href="${SITE}/${s}">${titles[s]}</a>`).join('')
      + ` · <a href="${SITE}/${src}">${srcLabel(src)}</a></small>`

    // Splitting a wiki page moves its cards to new files. `guid_page:` pins the hash to the path
    // the ids were minted under, so the export still reaches the existing notes and Anki just
    // re-decks and re-tags them — a page reorganisation costs no review scheduling.
    for (const note of parse(body, page)) {
      const guid = guidOf(fm.guid_page || page, note.id)
      if (seen.has(guid)) throw new Error(`${page}: duplicate id [${note.id}]`)
      seen.add(guid)
      problems.push(...lint(note, page))

      const tags = [...pageTags]
      if (note.section === 'retired') tags.push('digestpedia::retired')

      if (!existsSync(join(ROOT, 'wiki', 'sources', `${note.source}.md`))) {
        problems.push(`${page} [${note.id}]: unknown source ${note.source}`)
      }
      for (const s of note.also) if (!titles[s]) problems.push(`${page} [${note.id}]: unknown also page ${s}`)
      if (note.at && note.at !== '-' && !anchors.has(note.at) && note.section !== 'retired') {
        problems.push(`${page} [${note.id}]: at:${note.at} is not a heading on the page (link falls back to page top)`)
      }

      const text = note.section === 'retired'
        ? 'RETIRED — no longer maintained. {{c1::delete me}}'
        : note.text.join('\n')
      const extra = backExtra(tsv(note.extra.join('\n')), footerFor(note.source, note.also, anchors.has(note.at) ? note.at : null))
      rows.push([guid, deck, tags.join(' '), tsv(text), extra].join('\t'))
      notes.push({ guid, file: relative(cardsDir, file), id: note.id, section: note.section, deck, tags, text: tsv(text), extra })
    }
  }

  const out = join(cardsDir, 'dist', 'khnl-gi-wiki.txt')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, [
    '#separator:tab', '#html:true', '#notetype:Cloze',
    '#guid column:1', '#deck column:2', '#tags column:3',
    '#columns:guid\tdeck\ttags\tText\tBack Extra', ''
  ].join('\n') + '\n' + rows.join('\n') + '\n')
  writeFileSync(join(cardsDir, 'dist', 'khnl-gi-wiki.json'), JSON.stringify(notes))

  if (problems.length) {
    process.stderr.write(`\n${problems.length} problem(s):\n` + problems.join('\n') + '\n')
    process.exitCode = 1
  }
  process.stderr.write(`\n${rows.length} notes → ${out}\n`)
}

async function test () {
  const { strict: assert } = await import('node:assert')
  const fixture = `[a1b2c3]{acg-2020-thing} Anchor line
- one {{c1::x}}
- two {{c1::y}}
> extra line

[d4e5f6]{aga-2024-other}{also:x-y,z} Atomic {{c1::fact}}

# Retired

[999999]{acg-2020-thing} gone`

  const notes = parse(fixture, 'p.md')
  assert.equal(notes.length, 3)
  assert.equal(notes[0].source, 'acg-2020-thing')
  assert.deepEqual(notes[0].extra, ['extra line'])
  assert.deepEqual(notes[0].also, [])
  assert.deepEqual(notes[1].also, ['x-y', 'z'])
  assert.equal(notes[0].at, null)
  const at = parse('[a1b2c3]{acg-2020-thing}{at:dx-and-tx}{also:q} Atomic {{c1::fact}}', 'p.md')[0]
  assert.equal(at.at, 'dx-and-tx'); assert.deepEqual(at.also, ['q']); assert.deepEqual(at.text, ['Atomic {{c1::fact}}'])
  // heading ids match the site's slugger (index.html buildPageTOC)
  assert.deepEqual(headingIds('## Contents\n### Dx & Tx (EGD)\n```\n## not a heading\n```\n## [[gerd|GERD]] **Severity**\n## Contents'),
    ['contents', 'dx-tx-egd', 'gerd-severity', 'contents-2'])
  assert.deepEqual(notes[1].text, ['Atomic {{c1::fact}}'])
  assert.throws(() => parse('[abc123] no source', 'p.md'), /source-slug/)
  assert.equal(notes[0].text.length, 3)
  assert.equal(notes[2].section, 'retired')

  // guid is stable across a reword, distinct across ids
  assert.equal(guidOf('p.md', 'a1b2c3'), guidOf('p.md', 'a1b2c3'))
  assert.notEqual(guidOf('p.md', 'a1b2c3'), guidOf('p.md', 'd4e5f6'))
  assert.notEqual(guidOf('q.md', 'a1b2c3'), guidOf('p.md', 'a1b2c3'))

  // caps measure visible words, not cloze syntax
  assert.equal(wordCount('a {{c1::b c}} d'), 4)
  assert.equal(wordCount('a {{c1::b::a long hint here}} d'), 3)
  assert.equal(lint(notes[0], 'p.md').length, 0)
  assert.equal(lint({ ...notes[0], text: ['- ' + 'w '.repeat(20)] }, 'p.md').length, 2)
  // cloze cap counts distinct numbers: c1 reused four times is one card
  assert.equal(lint({ ...notes[1], text: ['{{c1::a}} {{c1::b}} {{c1::c}} {{c1::d}}'] }, 'p.md').length, 0)
  assert.equal(lint({ ...notes[1], text: ['{{c1::a}} {{c2::b}} {{c3::c}}'] }, 'p.md').length, 0)
  assert.equal(lint({ ...notes[1], text: ['{{c1::a}} {{c2::b}} {{c3::c}} {{c4::d}}'] }, 'p.md').length, 1)

  // deck tree follows the sidebar's order and labels, not the folder numbers
  const nav = { order: ['1-ds', '5-meds', '2-schemas'], meta: { '1-ds': { label: 'Disease Scripts' }, '5-meds': { label: 'Medications' }, '2-schemas': { label: 'Diagnostic Schemas' } }, labels: { 'colorectal-diseases': 'Colorectal' } }
  assert.equal(deckOf('5-meds/x.md', 'X', nav), 'Digestpedia Anki::2. Medications::X')
  assert.equal(deckOf('1-ds/colorectal-diseases/lesions-malignancy/y.md', 'Y', nav), 'Digestpedia Anki::1. Disease Scripts::Colorectal::Lesions Malignancy::Y')
  assert.throws(() => deckOf('9-nope/z.md', 'Z', nav), /sidebar/)
  // and the real sidebar parses
  assert.ok(siteNav().order.includes('5-meds'))

  assert.equal(titleCase('4-advanced-gi-procedures'), 'Advanced GI Procedures')
  assert.equal(titleCase('4-advanced-gi-procedures', true), '4. Advanced GI Procedures')
  assert.equal(titleCase('colorectal-procedures', true), 'Colorectal Procedures')
  assert.equal(srcLabel('aga-2025-endoscopic-resection-crc'), 'AGA 2025 Endoscopic Resection CRC')
  assert.equal(srcLabel('aasld-ast-2025-liver-transplant-graft-complications'), 'AASLD/AST 2025 Liver Transplant Graft Complications')
  assert.equal(srcLabel('aloysius-2026-ercp-timing'), 'Aloysius 2026 ERCP Timing')
  assert.equal(tsv('a\tb\nc'), 'a b<br>c')
  assert.equal(backExtra('note', 'FOOT'), '<hr>note<br>FOOT')
  assert.equal(backExtra('', 'FOOT'), '<hr>FOOT')
  process.stderr.write('ok\n')
}

if (process.argv.includes('--test')) await test()
else main()
