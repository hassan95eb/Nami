// Static link preview templates. The photographs are the same files used by the site.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const cards = {
  home: ["Artist and sculptor", "hero/artist-at-work.jpg"],
  about: ["Biography", "about/portrait.jpg"],
  cv: ["Artist CV", "about/gallery.jpg"],
  portfolio: ["Sculptures", "catalogue/naz.webp"],
  "exhibitions-recognition": ["Exhibitions", "about/event.jpg"],
  press: ["Press and media", "about/exhibition.jpg"],
  contact: ["Contact", "selected-works/sculpture-06.jpg"],
  blog: ["Journal", "hero/hands-in-creation.jpg"],
  "birds-of-dream": ["Birds of Dream", "journal/dream.jpg"],
  "endless-face": ["Endless Face", "journal/scream.jpg"],
  "tree-of-life": ["Tree of Life", "journal/tree.jpg"],
  "latent-film": ["Latent (for her)", null],
};

function pearl() {
  const rings = Array.from({ length: 32 }, (_, i) =>
    `<ellipse cx="300" cy="315" rx="${130 + i * 4}" ry="${75 + i * 2}"
      transform="rotate(${-54 + i * 1.6} 300 315)" fill="none" stroke="#eace95" opacity="${.7 - i * .016}"/>`
  );
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="630">
    <defs><radialGradient id="glow" cx=".33" cy=".27" r=".8">
      <stop stop-color="#fffef3"/><stop offset=".32" stop-color="#efe1bb"/>
      <stop offset=".77" stop-color="#97703d"/><stop offset="1" stop-color="#503824"/>
    </radialGradient></defs>
    ${rings.join("")}<circle cx="300" cy="315" r="56" fill="url(#glow)"/></svg>`);
}

const directory = "public/images/share";
await mkdir(directory, { recursive: true });
for (const [name, [label, photo]] of Object.entries(cards)) {
  const backdrop = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#101821"/>
    <path d="M68 92H152" stroke="#dfc18b" stroke-width="3"/>
    <text x="68" y="264" fill="#faf6ed" font-family="Georgia,serif" font-size="84">Parisa Nami</text>
    <text x="70" y="352" fill="#dfc18b" font-family="Arial,sans-serif" font-size="46">${label}</text>
    <text x="70" y="565" fill="#dfdbd1" font-family="Arial,sans-serif" font-size="19" letter-spacing="4">PARISANAMI.COM</text>
  </svg>`);
  const input = photo
    ? await sharp("public/images/" + photo).resize(600, 630, { position: "centre" }).png().toBuffer()
    : pearl();
  await sharp(backdrop).composite([{ input, left: 600, top: 0 }])
    .jpeg({ quality: 88 }).toFile(`${directory}/${name}.jpg`);
}
