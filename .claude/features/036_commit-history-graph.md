---
id: "036"
slug: commit-history-graph
title: Gráfica del historial de commits
role: frontend
type: feature
extends: null
---

# Gráfica del historial de commits

## Description
Visualización del historial de cada proyecto en su subpágina: actividad en el tiempo y, en los públicos, línea de tiempo de commits.

## Requirements
- Depende de 033 y 035. SVG/CSS propio, sin librerías de gráficos; cargar la skill `dataviz` antes de diseñarla.
- Privados: solo actividad agregada y reparto por tipo.
- Accesible: alternativa textual o tabla, sin depender solo del color, contraste AA en ambos temas, navegable con teclado, respeta `prefers-reduced-motion`.
- Historiales largos (>100 commits) legibles en móvil.

## Touches existing endpoints
no

## Done when
- La gráfica se ve en proyectos públicos y privados según las reglas; proyectos sin historial no muestran la sección (test Playwright).
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
