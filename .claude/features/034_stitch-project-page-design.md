---
id: "034"
slug: stitch-project-page-design
title: Diseño de la subpágina de proyecto con Stitch
role: frontend
type: feature
extends: null
---

# Diseño de la subpágina de proyecto con Stitch

## Description
Pide a Stitch el diseño de la subpágina de proyecto, coherente con el sistema visual actual, y lo deja versionado en el repo para implementarlo.

## Requirements
- Partir de `.claude/DESIGN.md` y `src/index.css` (mismos tokens, claro y oscuro, móvil y escritorio).
- Secciones: cabecera, problema, objetivo, cómo funciona, cómo se hizo, gráfica de commits, conclusiones, navegación entre proyectos.
- No enviar a Stitch datos privados ni de clientes; usar contenido genérico o de repos públicos.
- Guardar el export en `stitch_project_pages/` y apuntar en `.claude/notes.md` las desviaciones respecto al mockup.
- El usuario aprueba el diseño antes de dar la feature por cerrada.

## Touches existing endpoints
no

## Done when
- Export en `stitch_project_pages/` aprobado por el usuario; `DESIGN.md` actualizado si aparecen patrones nuevos.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
