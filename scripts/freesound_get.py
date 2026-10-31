"""Download the HQ preview of CC0 Freesound sounds by id; refuse anything not CC0."""
import re, sys, subprocess, html, os
out_dir = sys.argv[1]
credits = []
for spec in sys.argv[2:]:
    name, sid = spec.split('=')
    page = subprocess.run(['curl', '-sL', '-A', 'Mozilla/5.0', f'https://freesound.org/s/{sid}/'], capture_output=True, timeout=40).stdout.decode('utf-8', 'ignore')
    if 'publicdomain/zero' not in page and 'Creative Commons 0' not in page:
        print('NOT CC0, skipped', name, sid); continue
    mp3 = re.search(r'https://cdn\.freesound\.org/previews/[^"\']+?-hq\.mp3', page) or re.search(r'https://cdn\.freesound\.org/previews/[^"\']+?-lq\.mp3', page)
    title = html.unescape((re.search(r'<meta property="og:title" content="([^"]*)"', page) or [None, '?'])[1])
    url = mp3.group(0).replace('-lq.mp3', '-hq.mp3')
    dest = os.path.join(out_dir, name + '.mp3')
    subprocess.run(['curl', '-sL', '-o', dest, url], check=True, timeout=400)
    print(name, sid, title, os.path.getsize(dest))
    credits.append(f'- {name}: "{title}" https://freesound.org/s/{sid}/')
open(os.path.join(out_dir, 'credits.txt'), 'a').write('\n'.join(credits) + '\n')
