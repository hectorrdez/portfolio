---
id: "031"
slug: avatar-header
title: Avatar circular en el header
role: frontend
type: feature
extends: null
---

# Avatar circular en el header

## Description
Muestra el avatar circular (asset de 96 px creado en la 030) en el logo del header, junto a "HRT // QA", con un efecto sutil en hover.

## Requirements
- Depende de la 030 (reusa `public/` avatar 96 px).
- `Header.tsx`: avatar ~40 px dentro del enlace a `#home`, aro sutil con token del acento; en hover, giro/escala suave (CSS, respeta `prefers-reduced-motion`).
- Mantener "Héctor R. Tovar" en `md+`. Área táctil del enlace ≥ 44×44 px (WCAG 2.5.8). `aria-label` del enlace sin cambios; la imagen decorativa usa `alt=""`.
- Test Playwright: el logo sigue enlazando a `#home` y el avatar es visible en el header.

## Touches existing endpoints
no

## Done when
- Avatar visible en header en claro y oscuro, sin romper el nav en móvil.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
