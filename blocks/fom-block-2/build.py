"""Build the FoM Block 2 study app into a single self-contained index.html."""
import pathlib, sys, shutil
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'
DATA = ['w5.js','w6.js','w7.js','w8.js',
        'exam_w5.js','exam_w6.js','exam_w7.js','exam_w8.js',
        'story_w5.js','story_w6.js','story_w7.js','story_w8.js',
        'gloss_w5.js','gloss_w6.js','gloss_w7.js','gloss_w8.js',
        'sheet_w5.js','sheet_w6.js','sheet_w7.js','sheet_w8.js',
        'flow.js','figs.js']

def build(out_dir: pathlib.Path):
    shell = (src/'shell.html').read_text()
    data = '\n'.join((src/f).read_text() for f in DATA if (src/f).exists())
    app = (src/'app.js').read_text()
    viz = '\n'.join((src/f).read_text() for f in ['viz.js','viz_w5.js','viz_w6.js','viz_w7.js','viz_w8.js'] if (src/f).exists())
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
