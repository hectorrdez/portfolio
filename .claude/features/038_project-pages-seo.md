---
id: "038"
slug: project-pages-seo
title: SEO y accesibilidad de las subpáginas
role: frontend
type: change
extends: "029"
---

# SEO y accesibilidad de las subpáginas

## Description
Extiende seo-og-meta (029) a las subpáginas: título, descripción y sitemap por proyecto.

## Requirements
- Depende de 035 y 037.
- `document.title` y meta description por proyecto, restaurados al volver a la landing; URLs en `public/sitemap.xml`.
- Revisar jerarquía de encabezados (un H1 por página), landmarks y foco en la plantilla.

## Touches existing endpoints
no

## Done when
- Cada subpágina tiene título propio y aparece en el sitemap (test Playwright).
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
