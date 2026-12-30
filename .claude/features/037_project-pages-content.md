---
id: "037"
slug: project-pages-content
title: Contenido de cada subpágina
role: frontend
type: feature
extends: null
---

# Contenido de cada subpágina

## Description
Redacta para cada proyecto problema, objetivo, cómo funciona, cómo se hizo y conclusiones, a partir del código, los README y el historial.

## Requirements
- Depende de 032 y 035. Todo en español, tono de `DESIGN.md`.
- No inventar métricas, usuarios ni resultados. Privados: sin datos de cliente, rutas internas, hosts ni IPs.
- Las conclusiones son un borrador: no se publican (flag en los datos) hasta que el usuario las revise y apruebe.
- Entregar al usuario los borradores juntos para revisarlos.

## Touches existing endpoints
no

## Done when
- Todas las subpáginas tienen contenido; solo se muestran conclusiones aprobadas por el usuario.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
