import { expect, test, type Page } from "@playwright/test";

async function expectCaseStudySections(page: Page) {
  const main = page.getByRole("main");
  for (const name of ["Problema", "Objetivo", "Cómo funciona", "Cómo se hizo", "Conclusiones"]) {
    await expect(main.getByRole("heading", { name, exact: true })).toBeVisible();
  }
}

async function expectProjectEntry(page: Page, slug: string, title: string) {
  await expect(page).toHaveURL(`/proyectos/${slug}`);
  const main = page.locator("main#main-content");
  await expect(main.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
  await expect(main).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}

test("keyboard users can open a project card and return to the projects section", async ({ page }) => {
  await page.goto("/#proyectos");
  const projects = page.locator("section#proyectos");
  const projectLink = projects.getByRole("link", {
    name: "Ver proyecto: Dev harness y skills",
    exact: true,
  });
  await expect(projects).toBeFocused();

  for (let tab = 0; tab < 30; tab += 1) {
    await page.keyboard.press("Tab");
    if (await projectLink.evaluate((link) => link === document.activeElement)) break;
  }
  await expect(projectLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expectProjectEntry(page, "dev-harness-skills", "Dev harness y skills");

  const back = page.getByRole("main").getByRole("link", { name: "Volver a proyectos", exact: true });
  await page.keyboard.press("Tab");
  await expect(back).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL("/#proyectos");
  await expect(projects).toBeInViewport();
});

test("EduGreen loads directly with one H1 and shows its conclusions", async ({ page }) => {
  await page.goto("/proyectos/edugreen");
  await expectProjectEntry(page, "edugreen", "EduGreen");
  await expect(page.getByRole("heading", { level: 1, includeHidden: true })).toHaveCount(1);

  await expectCaseStudySections(page);
});

test("Nexo project page omits real-time claims", async ({ page }) => {
  await page.goto("/proyectos/nexo");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Nexo", exact: true })).toBeVisible();
  await expect(main).not.toContainText(/tiempo real/i);
});

for (const { name, section } of [
  { name: "Experiencia", section: "experiencia" },
  { name: "Contactar", section: "contacto" },
]) {
  test(`header link "${name}" opens its landing section from a project page`, async ({ page }) => {
    await page.goto("/proyectos/edugreen");
    await page.getByRole("banner").getByRole("link", { name, exact: true }).click();

    await expect(page).toHaveURL(`/#${section}`);
    await expect(page.locator(`section#${section}`)).toBeInViewport();
  });
}

test("previous and next links reset scroll and focus on each project", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 480 });
  await page.goto("/proyectos/edugreen");
  await expectProjectEntry(page, "edugreen", "EduGreen");
  const pager = page.getByRole("navigation", { name: "Otros proyectos", exact: true });
  const previous = pager.getByRole("link", { name: "Anterior SonarQube Checker", exact: true });
  await previous.scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await previous.click();
  await expectProjectEntry(page, "sonarqube_checker", "SonarQube Checker");

  const next = pager.getByRole("link", { name: "Siguiente EduGreen", exact: true });
  await next.scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await next.click();
  await expectProjectEntry(page, "edugreen", "EduGreen");
});

test("unknown project offers a route back to the projects section", async ({ page }) => {
  await page.goto("/proyectos/proyecto-inexistente");
  await expectProjectEntry(page, "proyecto-inexistente", "Proyecto no encontrado");
  await page.getByRole("main").getByRole("link", { name: "Volver a proyectos", exact: true }).click();

  await expect(page).toHaveURL("/#proyectos");
  await expect(page.locator("section#proyectos")).toBeInViewport();
});

test("private project shows its case study without a repository link", async ({ page }) => {
  await page.goto("/proyectos/dev-harness-skills");
  const main = page.getByRole("main");
  await expect(main.getByText("Repositorio privado", { exact: true })).toBeVisible();
  await expect(main.getByRole("link", { name: /^Ver repositorio\b/, includeHidden: true })).toHaveCount(0);
  await expectCaseStudySections(page);
  await expect(main.getByRole("heading", { name: "Conclusiones", exact: true })).toBeVisible();
});

test("public project exposes its repository link", async ({ page }) => {
  await page.goto("/proyectos/portfolio");
  await expect(page.getByRole("main").getByRole("link", { name: /^Ver repositorio\b/ }))
    .toHaveAttribute("href", "https://github.com/hectorrdez/portfolio");
});
