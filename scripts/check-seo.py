"""Audit the production export. Pass --local to check redirects against next dev too."""
import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from http.client import HTTPConnection
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit

out = Path("out")
origin = "https://www.parisanami.com"


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.meta, self.links, self.languages, self.schema = {}, [], {}, []
        self.canonical, self.images, self.ids = [], [], set()
        self.headings = 0
        self.title = self.active = ""
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a["lang"]
        if tag == "meta":
            self.meta[a.get("name", a.get("property"))] = a.get("content")
        if tag == "h1":
            self.headings += 1
        if tag == "a":
            self.links.append(a.get("href", ""))
        if tag == "img":
            self.images.append(a)
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a["href"])
        if tag == "link" and "hreflang" in a:
            self.languages[a["hreflang"]] = a["href"]
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self.active = tag

    def handle_endtag(self, tag):
        if tag == self.active:
            self.active = ""

    def handle_data(self, data):
        if self.active == "title":
            self.title += data
        elif self.active == "script":
            obj = json.loads(data)
            self.schema.extend(obj.get("@graph", [obj]))


def target(url):
    path = urlsplit(url).path
    return out / path.lstrip("/") / ("index.html" if path.endswith("/") else "")


tree = ET.parse(out / "sitemap.xml").getroot()
urls = {entry.findtext("{*}loc"): entry for entry in tree}
assert len(urls) == len(tree) == 36
pages = {url: Page(target(url)) for url in urls}
readers = list(out.glob("*/reader/*/index.html"))
assert len(readers) == 6
for file in readers:
    reader = Page(file)
    assert "noindex" in reader.meta["robots"] and not reader.languages and not reader.canonical, file
    assert "og:url" not in reader.meta
for url, page in pages.items():
    entry = urls[url]
    assert page.canonical == [url] and page.headings == 1, url
    assert page.title and page.meta["description"] and "noindex" not in page.meta["robots"], url
    assert page.languages == {el.get("hreflang"): el.get("href") for el in entry.findall("{*}link")}, url
    assert set(page.languages) == {"fa", "en", "tr", "x-default"}
    assert page.languages[page.lang] == url and page.languages["en"] == page.languages["x-default"], url
    assert all(pages[v].languages == page.languages for v in page.languages.values()), url
    assert page.meta["og:url"] == url and page.meta["twitter:image"] == page.meta["og:image"], url
    assert target(page.meta["og:image"]).is_file(), url
    assert page.meta["og:image:width"] == "1200" and page.meta["og:image:height"] == "630", url
    assert page.schema and (url.count("/") == 4 or any(s["@type"] == "BreadcrumbList" for s in page.schema)), url
    article = next((s for s in page.schema if s["@type"] == "BlogPosting"), {})
    assert entry.findtext("{*}lastmod") == (article.get("dateModified") or article.get("datePublished")), url
    for img in page.images:
        assert "alt" in img and target(img["src"]).is_file(), (url, img["src"])
        if "sculpture-0" in img["src"] and img.get("aria-hidden") != "true":
            assert len(img["alt"]) > 25 and not re.search(r"\d$", img["alt"]), (url, img["alt"])
    for link in page.links:
        parsed = urlsplit(urljoin(url, link))
        assert parsed.hostname != "parisanami.com", (url, link)
        if parsed.hostname != "www.parisanami.com":
            continue
        assert target(parsed.path).is_file(), (url, link)
        if parsed.fragment and not parsed.fragment.startswith("page="):
            assert parsed.fragment in pages[origin + parsed.path].ids, (url, link)
    for image in entry.findall("{*}image"):
        assert target(image.findtext("{*}loc")).is_file()
assert len({p.title for p in pages.values()}) == len({p.meta["description"] for p in pages.values()}) == len(pages)
assert len({p.meta["og:image"] for p in pages.values()}) == 12
print("36 indexable pages, 6 readers, metadata, structured data and internal links OK")

if "--local" in sys.argv:
    routes = {
        "/": "/en/", "/about-me": "/fa/about/", "/biography": "/fa/about/",
        "/parisa-nami-biography": "/en/about/", "/paint": "/fa/about/#painting",
        "/latest-news": "/fa/press/", "/post-5": "/fa/exhibitions-recognition/#ziba-2023",
        "/contact-me": "/fa/contact/", "/artist-s-works": "/fa/portfolio/", "/latent-film": "/latent-film/",
    }
    tags = {
        "پریسا+نامی": "/fa/about/", "بیوگرافی+پریسا+نامی": "/fa/about/",
        "پریسا+نامی+مجسمه+ساز": "/fa/about/", "parisa+nami": "/en/about/", "parisanami": "/en/about/",
        "کامران+حسین+زاده": "/fa/latent-film/", "Kamran+Hosseinzadeh": "/latent-film/",
    }
    routes.update({"/site/search?q=برچسب:" + k: v for k, v in tags.items()})
    for old, expected in routes.items():
        path = quote(old, safe="/?=:+")
        for hop in range(3):
            conn = HTTPConnection("127.0.0.1", 3000, timeout=25)
            conn.request("GET", path.split("#")[0])
            response = conn.getresponse()
            body = response.read()
            conn.close()
            if response.status == 200:
                break
            assert response.status == 308, (old, response.status)
            path = response.getheader("Location")
            assert path.startswith("/") and not path.startswith("//"), path
        assert response.status == 200 and path.split("?")[0] == expected, (old, path)
        endpoint, _, anchor = expected.partition("#")
        assert (origin + endpoint).encode() in body and (not anchor or anchor in pages[origin + endpoint].ids)
    print("17 historic Google Search destinations OK")
