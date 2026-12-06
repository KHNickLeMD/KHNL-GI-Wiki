import re, os, glob, sys
W = '/repo/KHNL-GI-Wiki/wiki'
def fm(p):
    t = open(p).read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', t, re.S)
    return (m.group(1), m.group(2)) if m else ('', t)
src = {}
for p in glob.glob(W + '/sources/*.md'):
    f, _ = fm(p)
    src[os.path.basename(p)[:-3]] = ('verified:' in f)
rows = []
for p in glob.glob(W + '/**/*.md', recursive=True):
    if '/sources/' in p or '/syntheses/' in p: continue
    f, b = fm(p)
    if 'verified:' in f: continue
    m = re.search(r'^sources:\s*\[(.*?)\]', f, re.M)
    if not m: continue
    ss = [s.strip() for s in m.group(1).split(',') if s.strip()]
    if not ss or any('nccn' in s for s in ss): continue
    unv = [s for s in ss if not src.get(s, False)]
    rev = 'quality_reviewed:' in f
    words = len(b.split())
    rows.append((len(unv), not rev, words, p.replace(W + '/', ''), unv))
rows.sort()
for r in [x for x in rows if x[1]][:15]:
    print(r[0], 'reviewed' if not r[1] else 'never', r[2], r[3], ' '.join(r[4]))
