import { expect, test } from "@playwright/test";

test("new projects appear in their category filters", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section#proyectos");
  const filters = section.getByRole("group", { name: "Filtrar proyectos por categoría" });

  for (const [category, names] of [
    ["IA", ["dragon-tui", "Jarvis Agent"]],
    ["Web", ["Servidor Minecraft Nazaret"]],
    ["Herramientas", ["Custom Wallpaper"]],
  ] as const) {
    await filters.getByRole("button", { name: category, exact: true }).click();
    for (const name of names) {
      await expect(section.getByRole("article", { name, exact: true })).toBeVisible();
    }
  }
});

test("Control del hogar links to both public repositories", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("section#proyectos").getByRole("article", {
    name: "Control del hogar",
    exact: true,
  });
  await expect(card.getByRole("link", { name: "Ver repositorio: Control del hogar", exact: true }))
    .toHaveAttribute("href", "https://github.com/hectorrdez/home-control-frontend");
  await expect(card.getByRole("link", { name: "Ver API: Control del hogar", exact: true }))
    .toHaveAttribute("href", "https://github.com/hectorrdez/home-control-backend");
});

test("new private project cards link only to their project pages", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section#proyectos");
  for (const [name, slug] of [
    ["Jarvis Agent", "jarvis-agent"],
    ["Servidor Minecraft Nazaret", "mc-nazaret"],
    ["Custom Wallpaper", "custom-wallpaper"],
  ]) {
    const card = section.getByRole("article", { name, exact: true });
    await expect(card).toBeVisible();
    await expect(card.getByRole("link", { includeHidden: true })).toHaveCount(1);
    await expect(card.getByRole("link", { name: `Ver proyecto: ${name}`, exact: true }))
      .toHaveAttribute("href", `/proyectos/${slug}`);
  }
});

test("projects section lists 21 projects and preserves the original access links", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("section#proyectos");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("article")).toHaveCount(21);

  await expect(
    section.getByRole("heading", { level: 3, name: "Nazaret336" }),
  ).toBeVisible();
  await expect(
    section.getByRole("link", { name: "Ver aplicación: Nazaret336" }),
  ).toHaveAttribute("href", "https://prueba-nazaret.hectorrdez.es");

  await expect(
    section.getByRole("heading", { level: 3, name: "Nexo" }),
  ).toBeVisible();
  await expect(
    section.getByRole("link", { name: "Ver aplicación: Nexo" }),
  ).toHaveAttribute("href", "https://nexo.hectorrdez.es");

  await expect(
    section.getByRole("heading", { level: 3, name: "Mambo Bot" }),
  ).toBeVisible();
  await expect(
    section.getByRole("link", { name: "Ver dashboard: Mambo Bot" }),
  ).toHaveAttribute("href", "https://mambo.hectorrdez.es/dashboard");

  await expect(
    section.getByRole("heading", { level: 3, name: "EduGreen" }),
  ).toBeVisible();
  await expect(
    section.getByRole("link", { name: "Repo frontend: EduGreen" }),
  ).toHaveAttribute("href", "https://github.com/hectorrdez/edugreen-web");
  await expect(
    section.getByRole("link", { name: "Repo backend: EduGreen" }),
  ).toHaveAttribute("href", "https://github.com/hectorrdez/edugreen-api");
});

test("EduGreen card links to its project page and repositories without a live-app link", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#proyectos");
  await section.scrollIntoViewIfNeeded();

  const eduGreenCard = section.getByRole("article", { name: "EduGreen" });

  await expect(
    eduGreenCard.getByRole("link", { name: /^Ver aplicación/ }),
  ).toHaveCount(0);
  await expect(eduGreenCard.getByRole("link")).toHaveCount(3);
  await expect(eduGreenCard.getByRole("link", { name: "Ver proyecto: EduGreen", exact: true }))
    .toHaveAttribute("href", "/proyectos/edugreen");
});

test("project cards show real tech stacks, not the mockup's invented ones", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#proyectos");
  await section.scrollIntoViewIfNeeded();

  const nexoCard = section.getByRole("article", { name: "Nexo" });
  await expect(nexoCard.getByText("Next.js")).toHaveCount(0);
  await expect(nexoCard.getByText("Vite", { exact: true })).toBeVisible();

  const eduGreenCard = section.getByRole("article", { name: "EduGreen" });
  await expect(eduGreenCard.getByText("Spring Boot")).toHaveCount(0);
  await expect(eduGreenCard.getByText("MySQL", { exact: true })).toBeVisible();
});

test("nav includes Proyectos between Experiencia and Formación", async ({
  page,
}) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Secciones" });
  const names = await navigation.getByRole("link").allTextContents();
  expect(names.map((name) => name.trim())).toEqual(
    expect.arrayContaining(["Experiencia", "Proyectos", "Formación"]),
  );
  const projectsIndex = names.findIndex((name) => name.trim() === "Proyectos");
  expect(names[projectsIndex - 1].trim()).toBe("Experiencia");
  expect(names[projectsIndex + 1].trim()).toBe("Formación");
  await page
    .getByRole("navigation", { name: "Secciones" })
    .getByRole("link", { name: "Proyectos" })
    .click();
  await expect(page.locator("#proyectos")).toBeInViewport();
});

test("category filters expose their state and show matching projects", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#proyectos");
  const filters = section.getByRole("group", { name: "Filtrar proyectos por categoría" });
  const categories = ["Todos", "IA", "Web", "Móvil", "Testing", "Herramientas"];

  await expect(filters.getByRole("button")).toHaveCount(categories.length);
  for (const category of categories) {
    await expect(filters.getByRole("button", { name: category, exact: true })).toHaveAttribute(
      "aria-pressed", category === "Todos" ? "true" : "false",
    );
  }

  await filters.getByRole("button", { name: "IA", exact: true }).click();
  await expect(filters.getByRole("button", { name: "IA", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(filters.getByRole("button", { name: "Todos", exact: true })).toHaveAttribute("aria-pressed", "false");
  const cards = section.getByRole("article");
  expect(await cards.count()).toBeGreaterThanOrEqual(2);
  for (const card of await cards.all()) {
    await expect(card.getByText("IA", { exact: true })).toBeVisible();
  }
  await expect(section.getByRole("article", { name: "Dev harness y skills" })).toBeVisible();
  await expect(section.getByRole("article", { name: "Nazaret336" })).toHaveCount(0);

  await filters.getByRole("button", { name: "Web", exact: true }).click();
  await expect(filters.getByRole("button", { name: "Web", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(filters.getByRole("button", { name: "IA", exact: true })).toHaveAttribute("aria-pressed", "false");
  await expect(section.getByRole("article", { name: "Nazaret336" })).toBeVisible();
});

test("private case study card links only to its project page", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("section#proyectos").getByRole("article", {
    name: "Dev harness y skills",
    exact: true,
  });
  await expect(card.getByText("Repositorio privado", { exact: true })).toBeVisible();
  await expect(card.getByRole("link", { includeHidden: true })).toHaveCount(1);
  await expect(card.getByRole("link", { name: "Ver proyecto: Dev harness y skills", exact: true }))
    .toHaveAttribute("href", "/proyectos/dev-harness-skills");
  await expect(card.getByRole("button", { name: "Ver caso de estudio", exact: true })).toHaveCount(0);
});

test("public project links to its repository", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#proyectos").getByRole("article", { name: "Portfolio" });
  await expect(card.getByRole("link", { name: "Ver repositorio: Portfolio" })).toHaveAttribute(
    "href", "https://github.com/hectorrdez/portfolio",
  );
});
