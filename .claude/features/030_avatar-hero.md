---
id: "030"
slug: avatar-hero
title: Avatar circular animado en el hero
role: frontend
type: feature
extends: null
---

# Avatar circular animado en el hero

## Description
Añade al hero el avatar ilustrado de Héctor (dibujo generado con IA) en formato circular, sin el borde blanco del original, con un efecto de movimiento sutil. Fuente: `F:\fotos_mias\Avatar de programador con gafas.webp`.

## Requirements
- Procesar la imagen con un recorte circular que elimine el borde blanco y esquinas; exportar a `public/` en dos tamaños (512 px hero, 96 px header, usado por la 031) en webp con alfa. Herramienta puntual (Pillow), sin dependencias nuevas en el proyecto.
- `Hero.tsx`: avatar en la columna derecha, encima de las tarjetas; en móvil arriba del contenido. `width`/`height` explícitos, `alt` descriptivo, `fetchpriority="high"`.
- Efecto en CSS puro (`@keyframes` en `src/index.css`, tokens de `DESIGN.md`): flotación suave, anillo con degradado del acento girando despacio, inclinación ligera en hover. Sin framer-motion ni librerías (notes.md).
- Todo movimiento desactivado con `prefers-reduced-motion`. Contraste AA en claro y oscuro.
- Test Playwright escopado a `section#home`: imagen cargada (naturalWidth > 0), `alt` presente, forma circular.

## Touches existing endpoints
no

## Done when
- El avatar se ve circular, sin bordes blancos, con movimiento; sin movimiento con reduced-motion.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
