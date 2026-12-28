import { expect, test } from "@playwright/test";
import { projects } from "../app/data/projects";
import { site } from "../app/site";

// Pages come from the project data, so new projects are tested automatically.
const pages = [
  { path: "/", title: site.name },
  ...projects.map(({ slug, title }) => ({
    path: `/projects/${slug}/`,
    title: `${title} | ${site.name}`,
  })),
];

for (const { path, title } of pages) {
  test(`${path} opens directly without errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });

    const response = await page.goto(path, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site.url + path);
    expect(problems).toEqual([]);
  });

  test(`${path} fits the screen width`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, title } of pages) {
    test(`${path} still has its own content`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }
});

test("a project address without the final slash still opens", async ({ page }) => {
  const [project] = projects;
  test.skip(!project, "There are no projects yet");
  if (!project) return;

  await page.goto(`/projects/${project.slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
});

test("the Projects menu works by keyboard", async ({ page }) => {
  const project = projects.at(-1);
  test.skip(!project, "There are no projects yet");
  if (!project) return;

  await page.goto("/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Projects" });
  const item = page.getByRole("menuitem", { name: project.title, exact: true });

  await trigger.press("Enter");
  await expect(page.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.press("Enter");
  await expect(page.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("End");
  await expect(item).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
});

test("an unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");

  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveTitle(site.name);
});
