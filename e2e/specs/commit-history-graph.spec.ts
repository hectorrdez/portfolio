import { readFileSync } from "node:fs";
import { expect, test, type Locator, type Page } from "@playwright/test";
import type { ProjectHistory, PublicProjectHistory } from "../../src/data/history/types";

function readHistory(slug: string): ProjectHistory {
  const file = new URL(`../../src/data/history/${slug}.json`, import.meta.url);
  return JSON.parse(readFileSync(file, "utf8")) as ProjectHistory;
}

const dragon = readHistory("dragon-tui") as PublicProjectHistory;
const home = readHistory("home-control");
const privateHistory = readHistory("dev-harness-skills");
const dateFormat = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function historyRegion(page: Page) {
  return page.getByRole("region", { name: "Historial de commits", exact: true });
}

function chartBars(region: Locator) {
  return region.getByRole("group", { name: /^Commits por / }).getByRole("button");
}

function commitLinks(region: Locator) {
  return region.getByRole("link", { name: /^Ver commit / });
}

async function expectStats(region: Locator, history: ProjectHistory) {
  await expect(region).toBeVisible();
  await expect(region.getByRole("term")).toHaveText([
    "Total de commits",
    "Primer commit",
    "Último commit",
  ]);
  await expect(region.getByRole("definition")).toHaveText([
    String(history.total),
    dateFormat.format(new Date(history.first)),
    dateFormat.format(new Date(history.last)),
  ]);
}

async function expectTypeBreakdown(region: Locator, history: ProjectHistory) {
  await expect(region.getByRole("heading", { name: "Distribución por tipo", exact: true }))
    .toBeVisible();
  for (const [type, count] of Object.entries(history.byType).filter(([, count]) => count > 0)) {
    const row = region.getByRole("listitem").filter({
      hasText: new RegExp(`\\(${type}\\)`),
    });
    const share = Math.round((count / history.total) * 100);
    await expect(row.getByText(`${count} · ${share} %`, { exact: true })).toBeVisible();
  }
}

test("public history shows JSON stats, type breakdown and paginated commit links", async ({ page }) => {
  await page.goto("/proyectos/dragon-tui");
  const region = historyRegion(page);
  await expectStats(region, dragon);
  await expectTypeBreakdown(region, dragon);
  await expect(region.getByRole("heading", { name: "Línea de tiempo", exact: true })).toBeVisible();

  expect(dragon.commits.length).toBeGreaterThan(20);
  const links = commitLinks(region);
  await expect(links).toHaveCount(20);
  await expect(links.first()).toHaveAttribute("href", dragon.commits[0].url);
  await region.getByRole("button", { name: "Mostrar más", exact: true }).click();
  const shown = Math.min(40, dragon.commits.length);
  await expect(links).toHaveCount(shown);
  await expect(links.nth(20)).toHaveAttribute("href", dragon.commits[20].url);
  await expect(region.getByText(`Mostrando ${shown} de ${dragon.commits.length}`, { exact: true }))
    .toBeVisible();
});

test("chart has one keyboard tab stop, a readout and a data table", async ({ page }) => {
  await page.goto("/proyectos/dragon-tui");
  const region = historyRegion(page);
  const bars = chartBars(region);
  const tableToggle = region.getByText("Ver datos en tabla", { exact: true });
  const table = region.getByRole("table", { name: /^Commits por / });
  await expect(region).toBeVisible();
  await expect(bars.nth(1)).toBeVisible();
  await expect(table).toBeHidden();

  await tableToggle.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(bars.last()).toBeFocused();
  for (const [key, bar] of [
    ["Home", bars.first()],
    ["ArrowRight", bars.nth(1)],
    ["ArrowLeft", bars.first()],
    ["End", bars.last()],
  ] as const) {
    await page.keyboard.press(key);
    await expect(bar).toBeFocused();
    const label = await bar.getAttribute("aria-label");
    expect(label).toBeTruthy();
    await expect(region.getByText(label ?? "", { exact: true })).toBeVisible();
    await expect.poll(() => bars.evaluateAll((elements) =>
      elements.filter((element) => (element as HTMLButtonElement).tabIndex >= 0).length,
    )).toBe(1);
  }
  await page.keyboard.press("Tab");
  await expect(tableToggle).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(table).toBeVisible();
  await expect(table.getByRole("columnheader")).toHaveText(["Periodo", "Commits"]);
  const counts = table.getByRole("row").getByRole("cell", { name: /^\d+$/ });
  await expect.poll(async () => (await counts.allTextContents())
    .reduce((sum, count) => sum + Number(count), 0)).toBe(dragon.total);
});

test("private history exposes aggregates only", async ({ page }) => {
  await page.goto("/proyectos/dev-harness-skills");
  const region = historyRegion(page);
  await expectStats(region, privateHistory);
  await expect(region.getByText("Proyecto privado: solo se muestran datos agregados.", { exact: true }))
    .toBeVisible();
  await expect(chartBars(region).first()).toBeVisible();
  await expectTypeBreakdown(region, privateHistory);
  await expect(region.getByRole("heading", { name: "Línea de tiempo", includeHidden: true }))
    .toHaveCount(0);
  await expect(region.getByRole("link", { includeHidden: true })).toHaveCount(0);
});

test("EduGreen has no history section", async ({ page }) => {
  await page.goto("/proyectos/edugreen");
  await expect(page.getByRole("heading", { level: 1, name: "EduGreen", exact: true })).toBeVisible();
  await expect(historyRegion(page)).toHaveCount(0);
});

test("next and previous project links reset chart, table and timeline state", async ({ page }) => {
  await page.goto("/proyectos/dragon-tui");
  const region = historyRegion(page);
  const bars = chartBars(region);
  const table = region.getByRole("table", { name: /^Commits por / });
  const pager = page.getByRole("navigation", { name: "Otros proyectos", exact: true });

  await expectStats(region, dragon);
  await bars.last().press("Home");
  await expect(bars.first()).toBeFocused();
  await region.getByText("Ver datos en tabla", { exact: true }).click();
  await expect(table).toBeVisible();
  await region.getByRole("button", { name: "Mostrar más", exact: true }).click();
  await expect(commitLinks(region).nth(20)).toBeVisible();

  await pager.getByRole("link", { name: "Siguiente Control del hogar", exact: true }).click();
  await expect(page).toHaveURL("/proyectos/home-control");
  await expectStats(region, home);
  await expect(bars.last()).toHaveAttribute("tabindex", "0");
  await expect(table).toBeHidden();
  await expect(commitLinks(region)).toHaveCount(20);

  await pager.getByRole("link", { name: "Anterior dragon-tui", exact: true }).click();
  await expect(page).toHaveURL("/proyectos/dragon-tui");
  await expectStats(region, dragon);
  await expect(bars.last()).toHaveAttribute("tabindex", "0");
  await expect(bars.first()).toHaveAttribute("tabindex", "-1");
  await expect(table).toBeHidden();
  await expect(commitLinks(region)).toHaveCount(20);
});

test("long history fits a 320px viewport", async ({ page }) => {
  expect(dragon.total).toBeGreaterThan(100);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/proyectos/dragon-tui");
  const region = historyRegion(page);
  await expectStats(region, dragon);
  await expect(commitLinks(region)).toHaveCount(20);
  await region.getByText("Ver datos en tabla", { exact: true }).click();
  await expect(region.getByRole("table", { name: /^Commits por / })).toBeVisible();
  await expect.poll(() => page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )).toBe(0);
});
