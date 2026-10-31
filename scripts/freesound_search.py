"""List CC0 Freesound results for a query: id, title, downloads, duration, author."""
import re, sys, subprocess, urllib.parse, html
def search(q, n=6):
    url = 'https://freesound.org/search/?' + urllib.parse.urlencode({'q': q, 'f': 'license:"Creative Commons 0"', 's': 'Downloads (most first)'})
    t = subprocess.run(['curl', '-sL', '-A', 'Mozilla/5.0', url], capture_output=True, timeout=40).stdout.decode('utf-8', 'ignore')
    out = []
    for block in t.split('data-mp3="')[1:]:
        g = lambda k: (re.search(k + r'="([^"]*)"', block) or [None, '?'])[1]
        m = re.search(r'href="/people/([^/]+)/sounds/(\d+)/"', block)
        if m and 'Creative Commons 0' in block:
            out.append((m.group(2), html.unescape(g('data-title')), g('data-num-downloads'), g('data-duration'), m.group(1), block.split('"')[0].replace('-lq.mp3', '-hq.mp3')))
        if len(out) >= n: break
    return out
if __name__ == '__main__':
    for q in sys.argv[1:]:
        print('==', q)
        for r in search(q): print('  ', r[0], '|', r[1][:55], '|', r[2], 'dl |', r[3][:5], 's |', r[4])
