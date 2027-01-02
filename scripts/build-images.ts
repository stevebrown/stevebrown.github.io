/**
 * Turns the full-size originals into AVIF and WebP files at several widths, in public/images,
 * and writes app/data/images.generated.ts, which <Picture> reads.
 *
 * The originals stay out of this public repository, so this runs on Steve's Mac, not in CI:
 * set IMAGE_MASTERS in .env to their folder, then run `npm run images`. Only new or changed originals are processed. After changing the quality
 * settings, run `npm run images -- --force` to redo them all.
 */
import { access, mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { imageSources, type ImageKind, type ImageSource } from "./image-sources.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = join(root, "public/images");
const manifestFile = join(root, "app/data/images.generated.ts");

const quality: Record<ImageKind, { avif: number; webp: number }> = {
  photo: { avif: 60, webp: 82 },
  screen: { avif: 65, webp: 88 },
};

type Built = {
  name: string;
  width: number;
  height: number;
  widths: number[];
  outputs: string[];
  rebuilt: boolean;
};

const outputFiles = (name: string, widths: readonly number[]): string[] =>
  widths.flatMap((width) => ["avif", "webp"].map((format) => join(outputDir, `${name}-${width}.${format}`)));

const modifiedAt = async (file: string): Promise<number> => {
  try {
    return (await stat(file)).mtimeMs;
  } catch {
    return 0; // Not written yet.
  }
};

const isUpToDate = async (master: string, outputs: readonly string[]): Promise<boolean> => {
  const masterTime = await modifiedAt(master);
  const outputTimes = await Promise.all(outputs.map(modifiedAt));
  return outputTimes.every((time) => time > masterTime);
};

const buildImage = async (mastersDir: string, source: ImageSource, force: boolean): Promise<Built> => {
  const master = join(mastersDir, source.file);
  const original = await sharp(master).metadata();
  // An original narrower than the largest width is also written at its own width.
  const largest = Math.min(original.width, Math.max(...source.widths));
  const widths = [...source.widths.filter((width) => width < largest * 0.9), largest];
  const height = Math.round((largest * original.height) / original.width);
  const outputs = outputFiles(source.name, widths);

  if (!force && (await isUpToDate(master, outputs))) {
    return { name: source.name, width: largest, height, widths, outputs, rebuilt: false };
  }

  const { avif, webp } = quality[source.kind];
  const base = join(outputDir, source.name);
  await mkdir(dirname(base), { recursive: true });

  // sharp converts to sRGB and leaves out camera and editing metadata.
  await Promise.all(
    widths.flatMap((width) => {
      const resized = sharp(master).resize({ width });
      return [
        resized.clone().avif({ quality: avif, effort: 4, chromaSubsampling: "4:4:4" }).toFile(`${base}-${width}.avif`),
        resized.clone().webp({ quality: webp, effort: 4, smartSubsample: true }).toFile(`${base}-${width}.webp`),
      ];
    }),
  );

  return { name: source.name, width: largest, height, widths, outputs, rebuilt: true };
};

/** Removes AVIF and WebP files that no source makes any more. SVGs are kept: they're added by hand. */
const removeUnusedFiles = async (images: readonly Built[]): Promise<void> => {
  const used = new Set(images.flatMap(({ outputs }) => outputs));
  const files = (await readdir(outputDir, { recursive: true })).map((file) => join(outputDir, file));
  await Promise.all(
    files.filter((file) => /\.(avif|webp)$/.test(file) && !used.has(file)).map((file) => rm(file)),
  );
};

const writeManifest = (images: readonly Built[]): Promise<void> => {
  const entries = images.map(
    ({ name, width, height, widths }) =>
      `  ${JSON.stringify(name)}: { width: ${width}, height: ${height}, widths: [${widths.join(", ")}] },`,
  );
  return writeFile(
    manifestFile,
    [
      "// Written by `npm run images`. Change scripts/image-sources.ts instead of this file.",
      "export const images = {",
      ...entries,
      "} as const;",
      "",
    ].join("\n"),
  );
};

const main = async (): Promise<void> => {
  const mastersDir = process.env.IMAGE_MASTERS;
  if (!mastersDir) throw new Error("Set IMAGE_MASTERS in .env to the folder with the full-size images.");
  if (!(await stat(mastersDir)).isDirectory()) throw new Error(`${mastersDir} is not a folder.`);

  // Check every original first, so a missing one doesn't leave the site without its images.
  await Promise.all(imageSources.map(({ file }) => access(join(mastersDir, file))));
  await mkdir(outputDir, { recursive: true });
  const force = process.argv.includes("--force");

  const built: Built[] = [];
  for (const source of imageSources) {
    const image = await buildImage(mastersDir, source, force);
    built.push(image);
    console.log(`${image.name}: ${image.rebuilt ? image.widths.join(", ") + "px" : "unchanged"}`);
  }
  await removeUnusedFiles(built);
  await writeManifest(built);
};

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
