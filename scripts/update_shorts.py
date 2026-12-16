#!/usr/bin/env python3
"""Fetch the latest videos from the SecureStart TH YouTube RSS feed and write
assets/data/shorts.json plus local thumbnails (assets/img/shorts/<id>.jpg).

Secure coding notes:
- Standard library only (no third-party packages to trust).
- Fixed, hard-coded URLs over HTTPS; timeouts and size limits on every download.
- The XML feed is untrusted: entity declarations (DOCTYPE) are rejected before parsing.
- Video IDs must match ^[A-Za-z0-9_-]{11}$ before they are used in a file name or URL.
- Titles are stored as plain text; the website inserts them with textContent.
- Old thumbnails that are no longer listed are deleted, so the folder stays small.
"""
import json
import pathlib
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = "UC_gN7zBn7ckunlYoIXg9wrw"
FEED_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
MAX_ITEMS = 8
MAX_FEED_BYTES = 2_000_000
MAX_IMG_BYTES = 600_000
ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "assets" / "data" / "shorts.json"
IMG_DIR = ROOT / "assets" / "img" / "shorts"


def fetch(url: str, limit: int) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "securestart-site-updater/1.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = r.read(limit + 1)
    if len(data) > limit:
        raise ValueError(f"response too large: {url}")
    return data


def main() -> int:
    raw = fetch(FEED_URL, MAX_FEED_BYTES)
    if b"<!DOCTYPE" in raw[:2000].upper() or b"<!ENTITY" in raw.upper():
        raise ValueError("feed contains a DOCTYPE/ENTITY declaration; refusing to parse")
    root = ET.fromstring(raw)

    items = []
    for entry in root.findall("a:entry", NS):
        vid = (entry.findtext("yt:videoId", default="", namespaces=NS) or "").strip()
        title = (entry.findtext("a:title", default="", namespaces=NS) or "").strip()
        published = (entry.findtext("a:published", default="", namespaces=NS) or "").strip()
        if not ID_RE.fullmatch(vid):
            continue
        title = re.sub(r"\s+", " ", title)[:140]
        items.append({"id": vid, "title": title, "published": published[:25]})
        if len(items) >= MAX_ITEMS:
            break

    # Videos used inside articles (front matter "youtube: <id>") keep their thumbnails
    # even after they drop out of the latest-videos list.
    post_ids = set()
    for md in (ROOT / "_posts").glob("*.md"):
        m = re.search(r'^youtube:\s*"?([A-Za-z0-9_-]{11})"?\s*$', md.read_text(encoding="utf-8"), re.M)
        if m:
            post_ids.add(m.group(1))

    IMG_DIR.mkdir(parents=True, exist_ok=True)
    kept = []
    targets = items + [{"id": i} for i in sorted(post_ids - {it["id"] for it in items})]
    for it in targets:
        dest = IMG_DIR / f"{it['id']}.jpg"
        if not dest.exists():
            try:
                # 'oar2' is the vertical Shorts frame; fall back to the standard thumbnail.
                try:
                    img = fetch(f"https://i.ytimg.com/vi/{it['id']}/oar2.jpg", MAX_IMG_BYTES)
                except Exception:
                    img = fetch(f"https://i.ytimg.com/vi/{it['id']}/hqdefault.jpg", MAX_IMG_BYTES)
                if not img.startswith(b"\xff\xd8"):
                    raise ValueError("not a JPEG")
                dest.write_bytes(img)
            except Exception as exc:  # skip this video, keep the rest
                print(f"thumbnail failed for {it['id']}: {exc}", file=sys.stderr)
                continue
        kept.append(it)

    wanted = {f"{it['id']}.jpg" for it in kept}
    kept = [it for it in kept if "title" in it]  # only the latest videos go into shorts.json
    for f in IMG_DIR.glob("*.jpg"):
        if f.name not in wanted:
            f.unlink()

    DATA.parent.mkdir(parents=True, exist_ok=True)
    DATA.write_text(json.dumps({"items": kept}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {len(kept)} videos")
    return 0


if __name__ == "__main__":
    sys.exit(main())
