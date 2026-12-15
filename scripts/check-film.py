"""Check the legacy film URL and its translations after npm run build."""
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = {}
        self.feed((Path("out") / path.lstrip("/") / "index.html").read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        self.tags.setdefault(tag, []).append(dict(attrs))


base = "https://www.parisanami.com"
paths = {"en": "/latent-film/", "fa": "/fa/latent-film/", "tr": "/tr/latent-film/"}
alternates = {lang: base + path for lang, path in paths.items()}
alternates["x-default"] = alternates["en"]
sitemap = ET.parse("out/sitemap.xml")
for lang, path in paths.items():
    page = Page(path).tags
    assert page["html"][0]["lang"] == lang and len(page["h1"]) == 1
    assert not any(a.get("http-equiv", "").lower() == "refresh" for a in page["meta"])
    assert not any("noindex" in a.get("content", "") for a in page["meta"])
    assert [a["href"] for a in page["link"] if a["rel"] == "canonical"] == [base + path]
    assert {a["hreflang"]: a["href"] for a in page["link"] if "hreflang" in a} == alternates
    assert set(paths.values()) - {path} <= {a.get("href") for a in page["a"]}
    assert any(a.get("href") == path for a in Page(f"/{lang}/cv/").tags["a"])
    entries = [e for e in sitemap.getroot() if e.findtext("{*}loc") == base + path]
    assert len(entries) == 1
    assert {a.get("hreflang"): a.get("href") for a in entries[0].findall("{*}link")} == alternates
    print(path, "OK")
