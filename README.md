# MedNotes

Personal study site built from Schulich MD lecture slides.

**Live site:** https://mednotes-851.pages.dev (Cloudflare Pages, rebuilds automatically on every push to `main`; output directory `docs`).

```
Courses
├── Foundations of Medicine
│   ├── Block 1–2, 5   (placeholders)
│   ├── Block 3: Hematology   (live, 32 lectures)
│   └── Block 4: Immunity & Infection   (live, 26 lectures)
├── Principles of Medicine 1   (placeholder)
├── Principles of Medicine 2   (placeholder)
└── Transition to Clerkship    (placeholder)
```

## Build

```bash
python3 tools/build.py      # writes the whole site to docs/
python3 -m http.server -d docs 8000   # preview at http://localhost:8000
```

No dependencies beyond Python 3. The output in `docs/` is plain static HTML, so it
is served by Cloudflare Pages straight from `docs/` (no build command).

## Layout

| Path | What it is |
|---|---|
| `content/catalog.json` | Courses and blocks. Rename placeholder blocks, add blocks, or flip `status` to `live` here. |
| `tools/build.py` | Generates the course/block pages and builds each live block's app. |
| `assets/` | Shared styles and the light/dark toggle (theme is shared with the block apps). |
| `blocks/<app>/` | One folder per built block. `src/` holds lecture content (`w13.js`…), the exam layer (`exam.js`), visuals (`viz*.js`), the app (`app.js`) and the page shell. `build.py` bundles it into one `index.html`. |

## Adding a block

1. Create `blocks/<course>-<block>/` with a `build.py` exposing `build(out_dir)` (copy `fom-block-4`).
2. In `content/catalog.json`, set the block's `status` to `"live"` and `"app"` to the folder name.
3. Run `python3 tools/build.py`.

Source PDFs, QBanks and other people's notes go in `blocks/<app>/ref/`, which is git-ignored.
