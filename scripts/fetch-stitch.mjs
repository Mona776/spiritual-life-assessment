import { stitch } from "@google/stitch-sdk";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const PROJECT_ID = "17982288023710757328";

const SCREENS = [
  { id: "b6c2934d298548b89c4aae62ac0b5356", slug: "home-v1-nav" },
  { id: "e9d5f96f7d194595b15a4ab0f6c3cdda", slug: "about-stoic" },
  { id: "e649116641f3455489610f295acf486c", slug: "home-v1-full" },
  { id: "932e760a6b4a452a83529cf27c4c26a5", slug: "test-in-progress" },
  { id: "10a24d1a53d441ff9e33bfeac8f40f13", slug: "report" },
  { id: "cf66d8f4121c41d68157a1d81aaa9eff", slug: "home-unified" },
  { id: "d58ec5f422d940a2a656cda57660db5c", slug: "home-refined" },
];

const OUT_DIR = path.join(process.cwd(), "stitch-designs");

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function main() {
  const project = stitch.project(PROJECT_ID);
  await mkdir(OUT_DIR, { recursive: true });

  const manifest = [];

  for (const { id, slug } of SCREENS) {
    console.log(`Fetching screen ${slug} (${id})...`);
    const screen = await project.getScreen(id);
    const htmlUrl = await screen.getHtml();
    const imageUrl = await screen.getImage();

    const htmlPath = path.join(OUT_DIR, `${slug}.html`);
    const imgPath = path.join(OUT_DIR, `${slug}.png`);
    const metaPath = path.join(OUT_DIR, `${slug}.json`);

    const htmlSize = await download(htmlUrl, htmlPath);
    const imgSize = await download(imageUrl, imgPath);

    const meta = {
      screenId: id,
      slug,
      projectId: PROJECT_ID,
      htmlUrl,
      imageUrl,
      htmlPath: `${slug}.html`,
      imagePath: `${slug}.png`,
      htmlBytes: htmlSize,
      imageBytes: imgSize,
    };
    await writeFile(metaPath, JSON.stringify(meta, null, 2));

    manifest.push(meta);
    console.log(`  OK: ${slug}.html (${htmlSize}b), ${slug}.png (${imgSize}b)`);
  }

  await writeFile(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify({ projectId: PROJECT_ID, screens: manifest }, null, 2)
  );
  console.log("Done:", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
