---
id: "040"
slug: favicon-logo
title: Logo del favicon
role: frontend
type: change
extends: "029"
---

# Logo del favicon

## Description
Sustituye el favicon de plantilla por el logo `>HR` (opción D elegida por el usuario).

## Requirements
- `public/favicon.svg`: `>HR`, `>` verde (#4edea3), `HR` azul (#b4c5ff), fondo #0b1326 redondeado. Trazos, sin fuentes.
- `public/apple-touch-icon.png` 180x180, fondo sin esquinas redondeadas, enlazado en `index.html`.

## Touches existing endpoints
no

## Done when
- Ambos iconos se sirven y están enlazados (test Playwright).
- test.cjs is green.
