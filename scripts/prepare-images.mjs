import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDirectory = path.join(root, "src", "assets", "images");
const stimuliSheetPath = path.join(root, "src", "assets", "source", "stimuli", "sheet.png");
const stimuliOutDirectory = path.join(root, "public", "stimuli");

async function writeWebp(input, output, maxWidth, extract, removePaper = false) {
  const image = sharp(path.join(imageDirectory, input));
  const metadata = await image.metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error(`Could not read dimensions for ${input}.`);
  }

  const pipeline = extract ? image.extract(extract) : image;
  const { data, info } = await pipeline
    .resize({ width: maxWidth, withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (removePaper) {
    const cornerSize = Math.min(8, Math.floor(Math.min(info.width, info.height) / 4));
    const paper = [0, 0, 0];
    let sampleCount = 0;

    for (const [left, top] of [
      [0, 0],
      [info.width - cornerSize, 0],
      [0, info.height - cornerSize],
      [info.width - cornerSize, info.height - cornerSize],
    ]) {
      for (let y = top; y < top + cornerSize; y += 1) {
        for (let x = left; x < left + cornerSize; x += 1) {
          const offset = (y * info.width + x) * info.channels;
          for (let channel = 0; channel < 3; channel += 1) {
            paper[channel] += data[offset + channel];
          }
          sampleCount += 1;
        }
      }
    }

    const paperAverage = paper.map((channel) => channel / sampleCount);
    const transparentThreshold = 20;
    const featherDistance = 45;

    for (let offset = 0; offset < data.length; offset += info.channels) {
      const distance = Math.hypot(
        data[offset] - paperAverage[0],
        data[offset + 1] - paperAverage[1],
        data[offset + 2] - paperAverage[2],
      );
      const paperOpacity = Math.max(
        0,
        Math.min(1, (distance - transparentThreshold) / featherDistance),
      );
      data[offset + 3] = Math.round(data[offset + 3] * paperOpacity);
    }
  }

  await sharp(data, { raw: info })
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(imageDirectory, output));

  const result = await sharp(path.join(imageDirectory, output)).metadata();
  console.log(`${output}: ${result.width}x${result.height}`);
}

await mkdir(imageDirectory, { recursive: true });

const stripMetadata = await sharp(
  path.join(imageDirectory, "dimensions-strip.jpeg"),
).metadata();

if (!stripMetadata.width || !stripMetadata.height) {
  throw new Error("Could not read dimensions for dimensions-strip.jpeg.");
}

const stripWidth = stripMetadata.width;
const panelInset = Math.max(2, Math.round(stripWidth * 0.006));
const firstDivider = Math.round(stripWidth / 3);
const secondDivider = Math.round((stripWidth * 2) / 3);
const panels = [
  { left: 0, width: firstDivider - panelInset },
  {
    left: firstDivider + panelInset,
    width: secondDivider - firstDivider - panelInset * 2,
  },
  {
    left: secondDivider + panelInset,
    width: stripWidth - secondDivider - panelInset,
  },
];

await writeWebp("hero.jpeg", "hero.webp", 1600);
await writeWebp("flower.jpeg", "flower.webp", 1000);
await writeWebp("dimensions-strip.jpeg", "icon-tendencies.webp", 600, {
  ...panels[0],
  top: 0,
  height: stripMetadata.height,
}, true);
await writeWebp("dimensions-strip.jpeg", "icon-situations.webp", 600, {
  ...panels[1],
  top: 0,
  height: stripMetadata.height,
}, true);
await writeWebp("dimensions-strip.jpeg", "icon-emotions.webp", 600, {
  ...panels[2],
  top: 0,
  height: stripMetadata.height,
}, true);

await mkdir(stimuliOutDirectory, { recursive: true });

const sheetMetadata = await sharp(stimuliSheetPath).metadata();
if (!sheetMetadata.width || !sheetMetadata.height) {
  throw new Error("Could not read dimensions for src/assets/source/stimuli/sheet.png.");
}

const scaleX = sheetMetadata.width / 1536;
const scaleY = sheetMetadata.height / 1024;
const stimulusCrops = [
  { name: "forest-path.webp", left: 48, top: 50, size: 430 },
  { name: "lighthouse.webp", left: 553, top: 50, size: 430 },
  { name: "open-door.webp", left: 1056, top: 51, size: 430 },
  { name: "river.webp", left: 47, top: 534, size: 430 },
  { name: "crowd.webp", left: 554, top: 534, size: 430 },
  { name: "hilltop-tree.webp", left: 1056, top: 534, size: 430 },
];

for (const crop of stimulusCrops) {
  const extractBox = {
    left: Math.round(crop.left * scaleX),
    top: Math.round(crop.top * scaleY),
    width: Math.round(crop.size * scaleX),
    height: Math.round(crop.size * scaleY),
  };
  const outPath = path.join(stimuliOutDirectory, crop.name);

  await sharp(stimuliSheetPath)
    .extract(extractBox)
    .resize(640, 640)
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath);

  const [meta, fileStats] = await Promise.all([sharp(outPath).metadata(), stat(outPath)]);
  console.log(
    `stimuli/${crop.name}: ${meta.width}x${meta.height}, ${(fileStats.size / 1024).toFixed(1)} KB`,
  );
}
