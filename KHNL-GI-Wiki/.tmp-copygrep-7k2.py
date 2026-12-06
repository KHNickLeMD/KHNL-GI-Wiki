import glob, re, sys
pat = re.compile(sys.argv[1], re.I)
for root in ['/repo/KHNL-GI-Wiki/wiki', '/cards']:
    for p in glob.glob(root + '/**/*.md', recursive=True):
        if p.endswith('/log.md'): continue
        try:
            for i, l in enumerate(open(p)):
                m = pat.search(l)
                if m:
                    s = max(0, m.start() - 100)
                    print(p.replace('/repo/KHNL-GI-Wiki/', ''), i + 1, l.strip()[s:s + 260])
        except Exception as e:
            pass
