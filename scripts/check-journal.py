"""Check the static blog export with Python's standard library after npm run build."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

out = Path("out")
origin = "https://www.parisanami.com"
urls = {node.text for node in ET.parse(out / "sitemap.xml").iterfind(".//{*}loc")}


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.tags = []
        self.schema = []
        self.in_schema = False
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        self.tags.append((tag, data))
        self.in_schema = tag == "script" and data.get("type") == "application/ld+json"

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_schema = False

    def handle_data(self, data):
        if self.in_schema:
            self.schema.extend(json.loads(data)["@graph"])

    def find(self, tag, **props):
        return [a for name, a in self.tags if name == tag and props.items() <= a.items()]


for lang in ("fa", "en", "tr"):
    files = list((out / lang / "blog").rglob("index.html"))
    assert len(files) == 4, files
    for file in files:
        page = Page(file)
        route = "/" + file.parent.relative_to(out).as_posix() + "/"
        canonical = origin + route
        assert canonical in urls, canonical
        assert page.find("link", rel="canonical", href=canonical), file
        for alternate in ("fa", "en", "tr", "x-default"):
            code = "en" if alternate == "x-default" else alternate
            assert page.find("link", hreflang=alternate, href=origin + "/" + code + route[3:]), file
        assert len(page.find("h1")) == 1 and page.find("meta", name="description"), file
        assert page.find("meta", property="og:image") and page.find("meta", name="twitter:card"), file
        kind = "Blog" if file.parent.name == "blog" else "BlogPosting"
        assert {v["@type"] for v in page.schema} == {"BreadcrumbList", kind}, file
        assert any(v.get("url") == canonical for v in page.schema), file
        for img in page.find("img"):
            assert "alt" in img and (out / img["src"].lstrip("/")).exists(), img
        for link in page.find("a"):
            url = urlsplit(link["href"])
            if url.netloc:
                continue
            target = out / url.path.strip("/") / "index.html" if url.path else file
            assert target.exists(), target
            if url.fragment.startswith("page="):
                assert (out / "images/reader" / target.parent.name / (url.fragment[5:] + ".webp")).exists(), url
            elif url.fragment:
                assert 'id="' + url.fragment + '"' in target.read_text(encoding="utf-8"), url
    print(lang, "OK")
