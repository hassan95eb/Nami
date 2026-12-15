"""Render the original PDFs for the static reader. Requires PyMuPDF and Pillow."""
from pathlib import Path
import pymupdf
from PIL import Image

root = Path(__file__).resolve().parents[1] / "public"
for book, width in [("art", 1320), ("portfolio", 2400)]:
    folder = root / "images" / "reader" / book
    folder.mkdir(exist_ok=True, parents=True)
    with pymupdf.open(root / "documents" / f"parisa-nami-{book}.pdf") as doc:
        for page in doc:
            scale = width / page.rect.width
            pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
            image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            image.save(folder / f"{page.number + 1}.webp", quality=86, method=4)
        print(book, len(doc))
