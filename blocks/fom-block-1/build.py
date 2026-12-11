"""Build the FoM Block 1 study app into a single self-contained index.html."""
import pathlib, sys, shutil
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'
DATA = ['w1.js','w2.js','w3.js','w4.js',
        'exam_w1.js','exam_w2.js','exam_w3.js','exam_w4.js',
        'story_w1.js','story_w2.js','story_w3.js','story_w4.js',
        'gloss_w1.js','gloss_w2.js','gloss_w3.js','gloss_w4.js',
        'sheet_w1.js','sheet_w2.js','sheet_w3.js','sheet_w4.js',
        'flow.js','figs.js']

def build(out_dir: pathlib.Path):
    shell = (src/'shell.html').read_text()
    data = '\n'.join((src/f).read_text() for f in DATA if (src/f).exists())
    app = (src/'app.js').read_text()
    viz = '\n'.join((src/f).read_text() for f in ['viz.js','viz_w1.js','viz_w2.js','viz_w3.js','viz_w4.js'] if (src/f).exists())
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
