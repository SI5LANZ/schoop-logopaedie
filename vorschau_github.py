#!/usr/bin/env python3
"""site/ -> _preview/ für GitHub Pages: Pfade mit Unterordner, noindex. Danach Branch gh-pages pushen."""
import re,shutil,pathlib
B='/schoop-logopaedie'; U='https://si5lanz.github.io'+B
R=pathlib.Path(__file__).parent; O=R/'_preview'; shutil.rmtree(O,ignore_errors=True); shutil.copytree(R/'site',O)
for f in O.rglob('*.html'):
    s=f.read_text(encoding='utf8')
    s=re.sub(r'((?:href|src|srcset|action|data-full)=")/(?!/)',rf'\1{B}/',s); s=s.replace(', /assets/',f', {B}/assets/').replace('"href_matches":"/*"',f'"href_matches":"{B}/*"')
    s=re.sub(r'<link rel="canonical"[^>]*>','',s); s=re.sub(r'<meta name="robots"[^>]*>','',s)
    s=s.replace('<meta name="theme-color"','<meta name="robots" content="noindex,nofollow"><meta name="theme-color"').replace('https://logopaedie-schoop.de/assets/',U+'/assets/')
    f.write_text(s,encoding='utf8')
(O/'.nojekyll').touch(); print('ok')
