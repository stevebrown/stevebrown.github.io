import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Picture } from "../app/components/picture";
import { images } from "../app/data/images.generated";

test("every listed image has its AVIF and WebP files", () => {
  const files = Object.entries(images).flatMap(([name, { widths }]) =>
    widths.flatMap((width) => [`${name}-${width}.avif`, `${name}-${width}.webp`]),
  );
  expect(files.filter((file) => !existsSync(`public/images/${file}`))).toEqual([]);
});

test("the browser can show the AVIF and WebP files at the listed shape", async ({ page }) => {
  await page.goto("/");
  const smallest = Object.entries(images).map(([name, { width, height, widths }]) => ({
    path: `/images/${name}-${widths[0]}`,
    ratio: width / height,
  }));

  const broken = await page.evaluate(async (items) => {
    const check = async (src: string, ratio: number): Promise<string | null> => {
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
      } catch {
        return `${src} could not be shown`;
      }
      const shape = image.naturalWidth / image.naturalHeight;
      return Math.abs(shape / ratio - 1) > 0.01 ? `${src} has the wrong shape` : null;
    };
    const results = await Promise.all(
      items.flatMap(({ path, ratio }) => ["avif", "webp"].map((format) => check(`${path}.${format}`, ratio))),
    );
    return results.filter((result) => result !== null);
  }, smallest);

  expect(broken).toEqual([]);
});

test("the site's own typefaces load", async ({ page }) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(request.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter(({ status }) => status === "loaded").map(({ family }) => family.replaceAll('"', ""));
  });

  expect(loaded).toEqual(expect.arrayContaining(["Radio Canada Big Variable", "Radio Canada Variable"]));
  const { origin } = new URL(page.url());
  expect(fontRequests.filter((url) => !url.startsWith(origin))).toEqual([]);
});

test("<Picture> uses AVIF at a size that suits the screen", async ({ page }) => {
  const markup = renderToStaticMarkup(
    createElement(Picture, {
      name: "infocus-lp130/projector",
      alt: "InFocus LP-130 projector",
      sizes: "100vw",
      priority: true,
      className: "h-auto w-full",
    }),
  );
  await page.goto("/");
  await page.locator("#main").evaluate((main, html) => {
    main.innerHTML = html;
  }, markup);

  const image = page.getByRole("img", { name: "InFocus LP-130 projector" });
  await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  const source = await image.evaluate((node: HTMLImageElement) => node.currentSrc);
  const neededWidth = await page.evaluate(() => window.innerWidth * window.devicePixelRatio);
  const shownWidth = Number(source.match(/-(\d+)\.avif$/)?.[1]);

  expect(shownWidth).toBeGreaterThanOrEqual(neededWidth);
  expect(shownWidth).toBeLessThan(neededWidth * 2);
});

const projectTypefaces = [
  { typeface: "united-healthcare", heading: "Gelasio Variable", text: "Inter Variable" },
  { typeface: "design-system-playbook", heading: "Lato", text: "Lato" },
  { typeface: "credit-union-research", heading: "Roboto Slab Variable", text: "Lato" },
  { typeface: "credit-union-storefront", heading: "Lexend Variable", text: "Lexend Variable" },
];

for (const { typeface, heading, text } of projectTypefaces) {
  test(`${typeface} pages use their own typefaces`, async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const used = await page.evaluate(async (name) => {
      document.documentElement.dataset.typeface = name;
      const firstFont = (selector: string): string => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`${selector} is missing`);
        return getComputedStyle(element).fontFamily.split(",")[0]?.replaceAll('"', "") ?? "";
      };
      const fonts = { heading: firstFont("h1"), text: firstFont("#main p") };
      await document.fonts.ready;
      const loaded = [...document.fonts]
        .filter(({ status }) => status === "loaded")
        .map(({ family }) => family.replaceAll('"', ""));
      return { ...fonts, loaded };
    }, typeface);

    expect(used).toMatchObject({ heading, text });
    expect(used.loaded).toEqual(expect.arrayContaining([heading, text]));
  });
}

test("a page only downloads its own typefaces, and loads them first", async ({ page }) => {
  const files: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") files.push(new URL(request.url()).pathname);
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const preloaded = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluateAll((links) => links.map((link) => new URL((link as HTMLLinkElement).href).pathname));

  expect(preloaded).toHaveLength(2);
  expect([...new Set(files)].sort()).toEqual([...preloaded].sort());
});
