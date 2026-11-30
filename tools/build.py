"""Build the whole MedNotes site into docs/ (served by GitHub Pages or any static host).

  python3 tools/build.py

Pages are generated from content/catalog.json. Live blocks with an "app" key are
built from blocks/<app>/build.py into their own folder.
"""
import json, pathlib, shutil, html, importlib.util
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT/'docs'
cat = json.loads((ROOT/'content/catalog.json').read_text())
e = html.escape

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Inter+Tight:wght@600;700;800&display=swap" rel="stylesheet">')
MOON = '<svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
SUN = '<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'

def page(title, body, depth, color='fom', current=''):
    r = '../'*depth
    nav = ''.join(f'<a class="hide-sm" href="{r}courses/{c["slug"]}/"{" aria-current=page" if current==c["slug"] else ""}>{e(c["short"])}</a>' for c in cat['courses'])
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>{FONTS}<link rel="stylesheet" href="{r}assets/site.css"><script src="{r}assets/site.js"></script></head>
<body data-c="{color}"><header class="top"><a class="brand" href="{r}"><span class="dots"><i style="background:var(--fom)"></i><i style="background:var(--pom1)"></i><i style="background:var(--pom2)"></i><i style="background:var(--ttc)"></i></span>{e(cat["site"]["title"])}</a>
<nav><a href="{r}"{" aria-current=page" if current=="home" else ""}>Courses</a>{nav}<button class="thm" id="thT" aria-label="Switch light or dark mode" title="Switch light / dark mode">{MOON}{SUN}</button></nav></header>
<main>{body}</main><footer class="foot">Personal study notes built from Schulich lecture slides. Not an official resource.</footer></body></html>'''

def write(rel, text):
    p = OUT/rel; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(text)

def block_card(c, b, href):
    live = b['status'] == 'live'
    meta = (f'<span class="pill">{e(b.get("weeks",""))}</span><span class="pill">{b.get("lectures","")} lectures</span>' if live
            else '<span class="pill soon">Coming soon</span>')
    tag = 'a' if live else 'div'
    return (f'<{tag} class="card{"" if live else " soon"}"{f" href={chr(34)}{href}{chr(34)}" if live else ""}>'
            f'<span class="kick">{e(c["short"])}</span><h3>{e(b["title"])}</h3>'
            f'<p>{e(b.get("subtitle") or "Placeholder — not built yet.")}</p><div class="meta">{meta}</div></{tag}>')

def build():
    if OUT.exists(): shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(ROOT/'assets', OUT/'assets')
    (OUT/'.nojekyll').write_text('')
    # home
    cards = []
    for c in cat['courses']:
        live = sum(b['status']=='live' for b in c['blocks'])
        meta = f'<span class="pill">{live} block{"s" if live!=1 else ""} live</span>' if live else '<span class="pill soon">Coming soon</span>'
        cards.append(f'<a class="card{"" if live else " soon"}" data-c="{c["color"]}" href="courses/{c["slug"]}/"><span class="kick">Course</span><h2>{e(c["title"])}</h2><p>{e(c["blurb"])}</p><div class="meta">{meta}</div></a>')
    write('index.html', page(cat['site']['title'], f'<section class="hero"><h1>Courses</h1><p>{e(cat["site"]["tagline"])}</p></section><div class="grid">{"".join(cards)}</div>', 0, current='home'))
    # courses + blocks
    for c in cat['courses']:
        base = f'courses/{c["slug"]}/'
        crumb = f'<div class="crumb"><a href="../../">Courses</a> › {e(c["title"])}</div>'
        if c['blocks']:
            grid = '<div class="grid">' + ''.join(block_card(c, b, f'{b["slug"]}/') for b in c['blocks']) + '</div>'
        else:
            grid = '<div class="empty">No blocks yet. This course is a placeholder until its slides are added.</div>'
        write(base+'index.html', page(c['title'], f'{crumb}<section class="hero"><h1>{e(c["title"])}</h1><p>{e(c["blurb"])}</p></section>{grid}', 2, c['color'], c['slug']))
        for b in c['blocks']:
            bdir = base + b['slug'] + '/'
            if b['status'] == 'live' and b.get('app'):
                spec = importlib.util.spec_from_file_location('blk', ROOT/'blocks'/b['app']/'build.py')
                mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
                n = mod.build(OUT/bdir); print('built', bdir, n, 'bytes')
            else:
                body = (f'<div class="crumb"><a href="../../../">Courses</a> › <a href="../">{e(c["title"])}</a> › {e(b["title"])}</div>'
                        f'<section class="hero"><h1>{e(b["title"])}</h1><p>Coming soon. Add this block\'s slides to start building it.</p></section>'
                        f'<div class="empty">Placeholder</div>')
                write(bdir+'index.html', page(f'{b["title"]} · {c["title"]}', body, 3, c['color'], c['slug']))
    print('site built →', OUT)

if __name__ == '__main__':
    build()
