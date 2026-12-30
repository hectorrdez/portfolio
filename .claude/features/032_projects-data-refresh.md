---
id: "032"
slug: projects-data-refresh
title: Datos de proyectos al día
role: frontend
type: change
extends: "023"
---

# Datos de proyectos al día

## Description
Actualiza `src/data/projects.data.ts` con el estado real de `F:\proyectos` y de GitHub. Faltan proyectos y algunos han pasado a ser públicos. Extiende projects-data-github (023).

## Requirements
- Añadir: dragon-tui, jarvis-agent, nazaret336-frontend, mc-nazaret, custom-wallpaper.
- Comprobar la visibilidad de cada repo con `gh repo view`; solo los públicos llevan `repoUrl` (p. ej. home-control-backend y home-control-frontend ya son públicos).
- Excluidos (decisión del usuario): arbol-genealogico, tinder-automation, jira-helper.
- Privados: caso de estudio sin enlace ni datos de cliente. No inventar: todo sale de README, código o historial del repo.

## Touches existing endpoints
no

## Done when
- La landing muestra los proyectos nuevos en su categoría; ningún repo privado tiene enlace; ningún excluido aparece.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
