import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";

// Static Pages entry points must preload only the artwork for the requested route.
const html = await readFile("dist/index.html", "utf8");
const assets = await readdir("dist/assets");
const about = assets.find(
  (name) => name.startsWith("hero-about-workshop-") && name.endsWith(".webp"),
);
const mobile = assets.find(
  (name) => name.startsWith("hero-mobile-") && name.endsWith(".webp"),
);
const home = assets.find(
  (name) => name.startsWith("hero-portfolio-") && name.endsWith(".webp"),
);
if (
  !mobile ||
  !home ||
  !about ||
  !html.includes(home) ||
  !html.includes(mobile)
)
  throw new Error("Missing hero preload");
await mkdir("dist/about", { recursive: true });
await writeFile(
  "dist/about/index.html",
  html
    .replace(home, about)
    .replace(mobile, about)
    .replace(
      'content="https://dmitriyrim.github.io/spine-portfolio/"',
      'content="https://dmitriyrim.github.io/spine-portfolio/about/"',
    ),
);
await writeFile(
  "dist/404.html",
  html.replace(/<link\s+rel="preload"[\s\S]*?\/>/g, ""),
);
