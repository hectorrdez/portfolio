import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { PROJECTS_DATA } from "../../src/data/projects.data";

const origin = "https://hectorrdez.es";
const siteName = "Héctor Rodríguez Tovar";
const metadata = [
  ['meta[name="description"]', "content", "description"],
  ['link[rel="canonical"]', "href", "url"],
  ['meta[property="og:title"]', "content", "title"],
  ['meta[property="og:description"]', "content", "description"],
  ['meta[property="og:url"]', "content", "url"],
  ['meta[name="twitter:title"]', "content", "title"],
  ['meta[name="twitter:description"]', "content", "description"],
] as const;

async function expectMetadata(page: Page, values: { title: string; description: string; url: string }) {
  await expect(page).toHaveTitle(values.title);
  await expect(page.locator("head title")).toHaveCount(1);
  for (const [selector, attribute, key] of metadata) {
    const tag = page.locator(selector);
    await expect(tag).toHaveCount(1);
    await expect(tag).toHaveAttribute(attribute, values[key]);
  }
}

async function readMetadata(page: Page) {
  await expect(page).toHaveTitle(`${siteName} — Full-Stack Developer con IA`);
  return Promise.all([
    page.title(),
    ...metadata.map(([selector, attribute]) => page.locator(selector).getAttribute(attribute)),
  ]);
}

async function expectProjectMetadata(page: Page, project: (typeof PROJECTS_DATA)[number]) {
  const path = `/proyectos/${project.slug}`;
  await expect(page).toHaveURL(path);
  await expectMetadata(page, {
    title: `${project.titulo} — ${siteName}`,
    description: project.resumen,
    url: `${origin}${path}`,
  });
}

function hasCommitHistory(slug: string) {
  try {
    return JSON.parse(readFileSync(`src/data/history/${slug}.json`, "utf8")).total > 0;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

for (const project of PROJECTS_DATA) {
  test(`${project.slug} exposes project metadata and a consistent heading outline`, async ({ page }) => {
    await page.goto(`/proyectos/${project.slug}`);
    await expectProjectMetadata(page, project);

    const main = page.getByRole("main");
    await expect(main).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(main.getByRole("heading", { level: 1, name: project.titulo, exact: true })).toBeVisible();
    if (project.conclusiones?.length) {
      await expect(main.getByRole("heading", { name: "Conclusiones", exact: true })).toBeVisible();
    }
    if (hasCommitHistory(project.slug)) {
      await expect(main.getByRole("heading", { level: 2, name: "Historial de commits", exact: true })).toBeVisible();
    }

    const levels = await page.getByRole("heading").evaluateAll((headings) =>
      headings.map((heading) => Number(heading.getAttribute("aria-level") ?? heading.tagName.slice(1))),
    );
    expect(levels[0]).toBe(1);
    for (let index = 1; index < levels.length; index += 1) {
      expect(levels[index], `Heading ${index + 1} skips a level`).toBeLessThanOrEqual(levels[index - 1] + 1);
    }
  });
}

test("project links update metadata and returning restores landing metadata", async ({ page }) => {
  await page.goto("/");
  const landingMetadata = await readMetadata(page);
  const project = PROJECTS_DATA.find(({ slug }) => slug === "edugreen")!;
  const nextProject = PROJECTS_DATA.find(({ slug }) => slug === "sonarqube_checker")!;
  await page.goto(`/proyectos/${project.slug}`);
  await expectProjectMetadata(page, project);
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);

  await page.getByRole("navigation", { name: "Otros proyectos", exact: true })
    .getByRole("link", { name: `Anterior ${nextProject.titulo}`, exact: true }).click();
  await expectProjectMetadata(page, nextProject);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);

  await page.getByRole("main").getByRole("link", { name: "Volver a proyectos", exact: true }).click();
  await expect(page).toHaveURL("/#proyectos");
  expect(await readMetadata(page)).toEqual(landingMetadata);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
});

test("retired projects are absent from the catalogue, landing and sitemap", async ({ page, request }) => {
  await page.goto("/#proyectos");
  const section = page.locator("section#proyectos");
  await expect(section.getByRole("article")).toHaveCount(18);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  const retiredProjects = [
    ["mambo-bot-v2", "Mambo Bot v2"],
    ["my-local-ai-implementation", "Implementación local de IA"],
    ["claude-code-mods", "Mods para Claude Code"],
  ] as const;

  for (const [slug, title] of retiredProjects) {
    expect(PROJECTS_DATA.some((project) => project.slug === slug), slug).toBe(false);
    await expect(section.getByRole("article", { name: title, exact: true, includeHidden: true })).toHaveCount(0);
    expect(xml).not.toContain(`/proyectos/${slug}`);
  }

  for (const [slug] of retiredProjects) {
    await page.goto(`/proyectos/${slug}`);
    await expect(page.getByRole("main").getByRole("heading", {
      level: 1,
      name: "Proyecto no encontrado",
      exact: true,
    })).toBeVisible();
  }
});

test("unknown project adds noindex until returning to the landing", async ({ page }) => {
  await page.goto("/proyectos/proyecto-inexistente");
  await expect(page).toHaveTitle(`Proyecto no encontrado — ${siteName}`);
  const robots = page.locator('meta[name="robots"]');
  await expect(robots).toHaveCount(1);
  await expect(robots).toHaveAttribute("content", /(?:^|,)\s*noindex\s*(?:,|$)/i);

  await page.getByRole("main").getByRole("link", { name: "Volver a proyectos", exact: true }).click();
  await expect(page).toHaveURL("/#proyectos");
  await expect(robots).toHaveCount(0);
});

test("sitemap lists the landing and every project page", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const path of ["/", ...PROJECTS_DATA.map(({ slug }) => `/proyectos/${slug}`)]) {
    expect(xml).toContain(`<loc>${origin}${path}</loc>`);
  }
});
