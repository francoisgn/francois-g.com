# Sources of the README visuals

| File | Gives |
|---|---|
| `banner.html` | `docs/assets/banner.png`, the README banner (2560×720) |
| `social-preview.html` | `docs/assets/social-preview.png`, the repository's link preview (1280×640), uploaded by hand in Settings → General → Social preview |
| `motif.css`, `motif.js` | The motif both share: a light window and a dark phone, in the site's Liquid Glass colours |

```sh
docs/assets/src/render-visuals.sh        # headless Chrome; CHROME=/path/to/chrome to override
```

Render on a Mac: the text uses the system font (San Francisco). Abstract shapes and stable traits only: no project
list, count or version, which would go stale in links already shared.

## Diagrams (`docs/diagrams/`)

`gen.py` is the source (layout as code, fixed seeds). It writes the `.excalidraw` scenes, which `render.py` exports to
self-contained SVGs. The export tools are not committed: build them once with `diagram-tools.sh DIR`, from the
`readme-style` skill of [francoisgn/claude-skills](https://github.com/francoisgn/claude-skills).

```sh
python3 docs/diagrams/gen.py
EXCALIDRAW_TOOLS=DIR python3 docs/diagrams/render.py docs/diagrams functional functional-dark architecture architecture-dark
```

Another browser: `CHROME=/path/to/chrome`. `PREVIEW=1` also writes PNGs to look at, never committed.
