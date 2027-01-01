# Prep raw text for quality-review subagents.
# Usage: python3 .tmp-qprep-7k2.py <page.md> [...]
# For each page: reads its sources: list, each source page's raw: (string or block list),
# runs pdftotext -layout and writes .tmp-vtxt-7k2/<source-slug>[-N].txt with
# "=== PDF PAGE n ===" markers. Prints a manifest per page.
import re, os, sys, subprocess
R = '/repo/KHNL-GI-Wiki'
OUT = R + '/.tmp-vtxt-7k2'
os.makedirs(OUT, exist_ok=True)

def fm(p):
    t = open(p).read()
    m = re.match(r'---\n(.*?)\n---\n', t, re.S)
    return m.group(1) if m else ''

def raws(f):
    m = re.search(r'^raw:\s*(.*)$', f, re.M)
    if not m:
        return []
    v = m.group(1).strip()
    if v:
        return [v.strip('"\'')]
    out = []
    for l in f[m.end():].split('\n')[1:]:
        mm = re.match(r'\s+-\s+(.*)', l)
        if not mm:
            break
        out.append(mm.group(1).strip().strip('"\''))
    return out

for page in sys.argv[1:]:
    f = fm(page)
    m = re.search(r'^sources:\s*\[(.*?)\]', f, re.M)
    ss = [s.strip() for s in m.group(1).split(',') if s.strip()] if m else []
    print('PAGE', page)
    for s in ss:
        sp = R + '/wiki/sources/' + s + '.md'
        if not os.path.exists(sp):
            print('  ', s, 'NO SOURCE PAGE'); continue
        for i, r in enumerate(raws(fm(sp))):
            pdf = R + '/raw/' + r
            name = s + ('' if i == 0 else '-%d' % i) + '.txt'
            if not os.path.exists(pdf):
                print('  ', s, 'MISSING RAW', r); continue
            if not pdf.lower().endswith('.pdf'):
                print('  ', s, 'NON-PDF', pdf); continue
            txt = subprocess.run(['pdftotext', '-layout', pdf, '-'], capture_output=True, text=True).stdout
            pages = txt.split('\f')
            with open(OUT + '/' + name, 'w') as o:
                for n, pg in enumerate(pages, 1):
                    if pg.strip():
                        o.write('\n=== PDF PAGE %d ===\n' % n + pg)
            print('  ', s, '->', OUT + '/' + name, '| PDF:', pdf, '| pages', len(pages))
