"""Build the PoM 1 Cardiology study app into a single self-contained index.html."""
import pathlib, sys, shutil
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'
WK = ['1','2','3','3x','4','4x','5']
DATA = [f'{p}{w}.js' for p in ('w','exam_w','story_w','gloss_w','sheet_w') for w in WK] + ['flow.js','figs.js']
VIZ = ['viz.js'] + [f'viz_w{w}.js' for w in WK]

def build(out_dir: pathlib.Path):
    shell = (src/'shell.html').read_text()
    data = '\n'.join((src/f).read_text() for f in DATA if (src/f).exists())
    app = (src/'app.js').read_text()
    viz = '\n'.join((src/f).read_text() for f in VIZ if (src/f).exists())
    for part in (data, app, viz):
        assert '</script' not in part
    out = shell.replace('/*__DATA__*/', data).replace('/*__VIZ__*/', viz).replace('/*__APP__*/', app)
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir/'index.html').write_text(out)
    if (here/'img').is_dir():
        shutil.copytree(here/'img', out_dir/'img', dirs_exist_ok=True)
    return len(out)

if __name__ == '__main__':
    target = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else here/'out'
    print(build(target))
