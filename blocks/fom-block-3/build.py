"""Build the FoM Block 3 study app into a single self-contained index.html."""
import pathlib, sys, shutil
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'
DATA = ['w9.js','w10.js','w11.js','w12.js',
        'exam_w9.js','exam_w10.js','exam_w11.js','exam_w12.js',
        'story_w9.js','story_w10.js','story_w11.js','story_w12.js',
        'gloss_w9.js','gloss_w10.js','gloss_w11.js','gloss_w12.js',
        'sheet_w9.js','sheet_w10.js','sheet_w11.js','sheet_w12.js',
        'flow.js','figs.js']

def build(out_dir: pathlib.Path):
    shell = (src/'shell.html').read_text()
    data = '\n'.join((src/f).read_text() for f in DATA if (src/f).exists())
    app = (src/'app.js').read_text()
    viz = '\n'.join((src/f).read_text() for f in ['viz.js','viz_w9.js','viz_w10.js','viz_w11.js','viz_w12.js'] if (src/f).exists())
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
