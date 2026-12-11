import { readdir, mkdir, copyFile, rm } from "node:fs/promises";
import { resolve, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const androidRoot = resolve(
  process.env.ANDROID_WIKI_PATH || join(projectRoot, "..", "ZouviroWiki-Android")
);

const sourceAssets = join(androidRoot, "games", "cs2", "src", "main", "assets");
const destination = join(projectRoot, "public", "wikis", "cs2");

const contentFiles = [
  "weapons.json",
  "maps.json",
  "ranks.json",
  "guides.json",
];

const imageCategories = ["weapons", "maps", "ranks", "guides"];

for (const file of contentFiles) {
  const source = join(sourceAssets, "content", file);
  const targetDir = join(destination, "content");

  await mkdir(targetDir, { recursive: true });
  await copyFile(source, join(targetDir, file));

  console.log(`Copied content: ${file}`);
}

for (const category of imageCategories) {
  const sourceDir = join(sourceAssets, "images", category);
  const targetDir = join(destination, "images", category);

  await rm(targetDir, { recursive: true, force: true });
  await mkdir(targetDir, { recursive: true });

  const entries = await readdir(sourceDir, { withFileTypes: true });
  const images = entries.filter(
    (entry) => entry.isFile() && extname(entry.name).toLowerCase() === ".webp"
  );

  for (const image of images) {
    await copyFile(
      join(sourceDir, image.name),
      join(targetDir, image.name)
    );
  }

  console.log(`Copied ${images.length} images: ${category}`);
}

console.log("CS2 content sync completed.");