#!/usr/bin/env python3
"""Build the README diagrams as .excalidraw scenes (light + dark).

Usage: python3 docs/diagrams/gen.py [OUTDIR]   (default: docs/diagrams)
Writes each scene of SCENES as NAME.excalidraw and NAME-dark.excalidraw. Layout as code: fixed
coordinates, fixed seeds, so a second run gives the same files. Excalifont, sketchy strokes (Excalidraw style).
Then render.py exports each scene to SVG. Hand edits to a scene are overwritten: change this file instead.
"""

import json
import random
import sys

LIGHT = {"bg": "#ffffff", "ink": "#1e1e1e", "muted": "#6b737c", "claude": "#d97757", "stop": "#c92a2a"}
DARK = {"bg": "#0d1117", "ink": "#d0d7de", "muted": "#8b949e", "claude": "#d97757", "stop": "#ff8787"}
# light fill -> dark fill (same hue, low luminance)
FILLS = {
    "blue": ("#a5d8ff", "#1b3a57"),
    "green": ("#b2f2bb", "#1d4428"),
    "teal": ("#c3fae8", "#143f37"),
    "red": ("#ffc9c9", "#562525"),
    "violet": ("#d0bfff", "#35275c"),
    "yellow": ("#ffec99", "#4a3f12"),
    "claude": ("#f9d9cb", "#5c2f1f"),
    "gray": ("#e9ecef", "#262c33"),
    "none": ("transparent", "transparent"),
}
EXCALIFONT = 5
CHAR_W = 0.5  # average glyph width / font size, enough to size free text


class Scene:
    def __init__(self, dark):
        self.dark = dark
        self.pal = DARK if dark else LIGHT
        self.els = []
        self.n = 0
        self.rnd = random.Random(42)

    def _base(self, kind, x, y, w, h, **kw):
        self.n += 1
        el = {
            "id": f"{kind[:2]}{self.n}",
            "type": kind,
            "x": x,
            "y": y,
            "width": w,
            "height": h,
            "angle": 0,
            "strokeColor": self.pal["ink"],
            "backgroundColor": "transparent",
            "fillStyle": "solid",
            "strokeWidth": 2,
            "strokeStyle": "solid",
            "roughness": 1,
            "opacity": 100,
            "groupIds": [],
            "frameId": None,
            "roundness": None,
            "seed": self.rnd.randint(1, 2**31 - 1),
            "version": 1,
            "versionNonce": self.rnd.randint(1, 2**31 - 1),
            "isDeleted": False,
            "boundElements": [],
            "updated": 1,
            "link": None,
            "locked": False,
        }
        el.update(kw)
        self.els.append(el)
        return el

    def text(self, x, y, s, size=20, align="left", w=None, color=None, container=None, valign="top"):
        lines = s.split("\n")
        h = len(lines) * size * 1.25
        if w is None:
            w = max(len(line) for line in lines) * size * CHAR_W
        return self._base(
            "text",
            x,
            y,
            w,
            h,
            text=s,
            originalText=s,
            fontSize=size,
            fontFamily=EXCALIFONT,
            textAlign=align,
            verticalAlign=valign,
            containerId=container,
            lineHeight=1.25,
            autoResize=True,
            strokeColor=self.pal.get(color, color) or self.pal["ink"],
        )

    def note(self, x, y, s, size=18, color="muted"):
        return self.text(x, y, s, size=size, color=color)

    def box(self, x, y, w, h, label="", fill="gray", size=20, dashed=False, ellipse=False, stroke=None, width=2):
        el = self._base(
            "ellipse" if ellipse else "rectangle",
            x,
            y,
            w,
            h,
            backgroundColor=FILLS[fill][1 if self.dark else 0],
            strokeStyle="dashed" if dashed else "solid",
            strokeWidth=width,
            strokeColor=self.pal.get(stroke, stroke) or self.pal["ink"],
            roundness=None if ellipse else {"type": 3},
        )
        if label:
            th = (label.count("\n") + 1) * size * 1.25
            t = self.text(
                x + 6, y + (h - th) / 2, label, size=size, align="center", w=w - 12, container=el["id"], valign="middle"
            )
            el["boundElements"].append({"type": "text", "id": t["id"]})
        return el

    def frame(self, x, y, w, h, title, size=22, stroke="muted", width=2):
        el = self.box(x, y, w, h, fill="none", dashed=True, stroke=stroke, width=width)
        self.text(x + 14, y + 10, title, size=size, color=stroke)
        return el

    def arrow(self, pts, both=False, dashed=False, start=None, end=None, color=None):
        x0, y0 = pts[0]
        rel = [[px - x0, py - y0] for px, py in pts]
        xs = [p[0] for p in rel]
        ys = [p[1] for p in rel]
        el = self._base(
            "arrow",
            x0,
            y0,
            max(xs) - min(xs),
            max(ys) - min(ys),
            points=rel,
            lastCommittedPoint=None,
            startArrowhead="arrow" if both else None,
            endArrowhead="arrow",
            elbowed=False,
            strokeStyle="dashed" if dashed else "solid",
            strokeColor=self.pal.get(color, color) or self.pal["ink"],
            roundness={"type": 2} if len(pts) == 2 else None,
            startBinding=None,
            endBinding=None,
        )
        for key, tgt in (("startBinding", start), ("endBinding", end)):
            if tgt is not None:
                el[key] = {"elementId": tgt["id"], "focus": 0, "gap": 4}
                tgt["boundElements"].append({"type": "arrow", "id": el["id"]})
        return el

    def doc(self):
        return {
            "type": "excalidraw",
            "version": 2,
            "source": "https://excalidraw.com",
            "elements": self.els,
            "appState": {"viewBackgroundColor": self.pal["bg"], "gridSize": None},
            "files": {},
        }


def functional(dark):
    """How content reaches visitors, and how a support request reaches the app's maintainer."""
    s = Scene(dark)
    s.text(40, 20, "francois-g.com: how content reaches its visitors", size=30)
    s.note(40, 64, "boxes: solid = in this repository, dashed = outside it")

    s.frame(40, 110, 270, 220, "Who writes")
    who = s.box(60, 176, 230, 100, "maintainer and\ncoding agents", fill="claude", dashed=True)
    s.frame(350, 110, 580, 220, "francois-g.com (this repo)")
    edit = s.box(370, 176, 250, 100, "1. edit typed content\nsrc/data/, src/i18n/", fill="green")
    check = s.box(660, 176, 250, 100, "2. pull request:\nchecks and build", fill="teal")
    s.frame(970, 110, 310, 220, "Hosting")
    pages = s.box(990, 176, 270, 100, "3. GitHub Pages\n(merge to main deploys)", fill="violet", dashed=True)

    s.arrow([(290, 226), (370, 226)], start=who, end=edit)
    s.arrow([(620, 226), (660, 226)], start=edit, end=check)
    s.arrow([(910, 226), (990, 226)], start=check, end=pages)

    s.frame(40, 390, 1240, 280, "Who reads")
    app = s.box(160, 450, 270, 90, "App Store users", fill="blue", dashed=True)
    visitor = s.box(990, 450, 270, 90, "visitors", fill="blue", dashed=True)
    apppages = s.box(160, 570, 270, 80, "/<app>/ pages in French:\npresentation, support, privacy", fill="green", size=17)
    home = s.box(990, 570, 270, 80, "home page:\n/ in English, /fr/ in French", fill="green", size=17)
    issue = s.box(520, 570, 270, 80, "public GitHub issue", fill="yellow", size=17, dashed=True)
    s.arrow([(1125, 276), (1125, 450)], start=pages, end=visitor)
    s.arrow([(1040, 276), (1040, 360), (295, 360), (295, 450)], start=pages, end=app)
    s.arrow([(295, 540), (295, 570)], start=app, end=apppages)
    s.arrow([(1125, 540), (1125, 570)], start=visitor, end=home)
    s.arrow([(430, 610), (520, 610)], start=apppages, end=issue)
    s.note(520, 475, "support goes through GitHub issues:\nno server to run", size=17)
    return s.doc()


def architecture(dark):
    """What the repository is made of, and what it talks to."""
    s = Scene(dark)
    s.text(40, 20, "francois-g.com: what it is made of", size=30)
    s.note(40, 64, "boxes: solid = in this repository, dashed = outside it")

    s.frame(40, 110, 640, 520, "Repository")
    data = s.box(60, 160, 280, 90, "src/data/ + src/i18n/\ntyped content, EN and FR", fill="green", size=18)
    ui = s.box(60, 290, 280, 90, "src/pages/, layouts/,\ncomponents/, styles/", fill="green", size=18)
    stars = s.box(380, 160, 280, 90, "src/lib/stars.ts\nstars at build time,\nstatic fallback", fill="green", size=18)
    public = s.box(380, 290, 280, 90, "public/\nCNAME, images, CV PDF", fill="gray", size=18)
    build = s.box(60, 430, 600, 70, "astro build: dist/ (static HTML and CSS)", fill="blue")
    relay = s.box(60, 540, 600, 70, "credit-immo-relay.yml runs scripts/credit-immo-relay.sh:\ncopies a support issue, once", fill="yellow", size=18)
    s.arrow([(200, 250), (200, 290)], start=data, end=ui)
    s.arrow([(380, 220), (340, 310)], start=stars, end=ui)
    s.arrow([(200, 380), (200, 430)], start=ui, end=build)
    s.arrow([(520, 380), (520, 430)], start=public, end=build)

    s.frame(760, 110, 520, 125, "GitHub Actions")
    ci = s.box(780, 155, 480, 60, "ci.yml: checks, build, deploy", fill="teal", size=18)

    s.frame(760, 260, 520, 370, "Outside", stroke="muted")
    api = s.box(780, 300, 220, 80, "GitHub REST API\n(public stars)", fill="violet", size=18, dashed=True)
    pages = s.box(1020, 300, 240, 80, "GitHub Pages\nwww.francois-g.com", fill="violet", size=18, dashed=True)
    dns = s.box(1020, 430, 240, 70, "Gandi DNS\n(apex and www)", fill="violet", size=18, dashed=True)
    priv = s.box(780, 540, 480, 70, "the app's private repository (issues)", fill="violet", size=18, dashed=True)
    s.arrow([(660, 465), (740, 465), (740, 248), (860, 248), (860, 215)], start=build, end=ci)
    s.arrow([(1140, 215), (1140, 300)], start=ci, end=pages)
    s.arrow([(1140, 430), (1140, 380)], start=dns, end=pages)
    s.arrow([(780, 330), (720, 330), (720, 205), (660, 205)], dashed=True, start=api, end=stars)
    s.arrow([(660, 575), (780, 575)], start=relay, end=priv)
    return s.doc()


SCENES = (("functional", functional), ("architecture", architecture))


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "docs/diagrams"
    for name, fn in SCENES:
        for dark, suffix in ((False, ""), (True, "-dark")):
            with open(f"{out}/{name}{suffix}.excalidraw", "w") as f:
                json.dump(fn(dark), f, indent=1)
                f.write("\n")


if __name__ == "__main__":
    main()
