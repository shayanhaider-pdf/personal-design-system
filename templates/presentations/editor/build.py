#!/usr/bin/env python3
"""Build a standalone editable HTML deck from authored slide sections and CSS."""
import argparse
import html
import json
import re
import uuid
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]


class SlideContract(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = {"id": set(), "data-edit-slot": set(), "data-oid": set()}
        self.count = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key, seen in self.ids.items():
            if key in attrs:
                value = attrs[key]
                if not value or value in seen:
                    raise ValueError(f"Missing or duplicate {key}: {value!r}")
                seen.add(value)
        if tag == "section" and "slide" in (attrs.get("class") or "").split():
            if attrs.get("id") != f"slide-{self.count}":
                raise ValueError("Slide IDs must be slide-0, slide-1, ...")
            self.count += 1
        if "data-slide-object" in attrs and not attrs.get("data-oid"):
            raise ValueError("Movable objects require data-oid")
        if "data-edit-slot" in attrs and attrs.get("data-slot-type") not in {"text", "image", "metric", "table-cell"}:
            raise ValueError("Editable slots require an explicit slot type")
        if tag in {"html", "head", "body", "script", "link", "style"}:
            raise ValueError(f"Unexpected {tag}; supply authored sections and separate CSS, not another runtime")


def build(slides, css="", title="Presentation", deck_id=None, mobile=False):
    contract = SlideContract()
    contract.feed(slides)
    contract.close()
    if not contract.count:
        raise ValueError("At least one section.slide is required")
    if re.search(r"</style\s*>", css, re.I):
        raise ValueError("CSS must not contain a closing style tag")
    t = json.loads((ROOT / "tokens.json").read_text())["light"]
    variables = {
        "deck-chrome-bg": t["popover"], "deck-chrome-border": t["border"],
        "deck-chrome-text": t["foreground"], "deck-chrome-muted": t["muted-foreground"],
        "deck-chrome-accent": t["sidebar-primary"], "deck-chrome-surface": t["secondary"],
        "deck-chrome-destructive": t["destructive"], "deck-chrome-shadow": "0 6px 24px rgb(0 0 0 / 12%)",
        "slide-bg-deep": t["background"], "font-body": "'Geist', system-ui, sans-serif",
        "font-display": "'Geist', system-ui, sans-serif", "body-size": "clamp(1rem, 1.5vw, 1.5rem)",
    }
    replacements = {
        "DECK_ID": html.escape(deck_id or uuid.uuid4().hex, quote=True),
        "TITLE": html.escape(title), "MOBILE": "enabled" if mobile else "desktop-default",
        "TOKENS": ":root {" + ";".join("--" + k + ":" + v for k, v in variables.items()) + "}",
        "AUTHOR_CSS": css, "SLIDES": slides,
    }
    shell = (HERE / "shell.html").read_text(encoding="utf-8")
    return re.sub(r"@@([A-Z_]+)@@", lambda m: replacements[m[1]], shell)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slides", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--css", type=Path)
    parser.add_argument("--title", default="Presentation")
    parser.add_argument("--deck-id", help="Reuse only for revisions of the same deck")
    parser.add_argument("--mobile", action="store_true")
    args = parser.parse_args()
    args.output.write_text(build(args.slides.read_text(encoding="utf-8"),
        args.css.read_text(encoding="utf-8") if args.css else "", args.title,
        args.deck_id, args.mobile), encoding="utf-8")


if __name__ == "__main__":
    main()
