---
id: "035"
slug: project-page-route
title: Ruta y plantilla de subpágina de proyecto
role: frontend
type: change
extends: "024"
---

# Ruta y plantilla de subpágina de proyecto

## Description
Cada proyecto tiene su propia página en `/proyectos/:slug` con problema, objetivo, cómo funciona y cómo se hizo. Sustituye el expandible de caso de estudio de projects-v3-filters (024).

## Requirements
- Depende de 032 y 034. Implementar el diseño aprobado reusando `Page`, `Card`, `ButtonLink`.
- Ampliar el tipo `ProjectData` con los campos nuevos (opcionales; una sección sin contenido no se pinta).
- Las cards de la landing enlazan a la subpágina; los filtros siguen funcionando.
- Los enlaces del header y footer deben llevar a la sección de la landing también desde una subpágina.
- Slug inexistente: mensaje claro y enlace de vuelta. Al navegar, scroll arriba y foco al contenido.
- Sin librerías nuevas. nginx ya sirve rutas SPA.

## Touches existing endpoints
no

## Done when
- Entrar en una subpágina desde la card, por URL directa y volver a la landing funciona (test Playwright, con teclado).
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
