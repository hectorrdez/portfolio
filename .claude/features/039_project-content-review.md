---
id: "039"
slug: project-content-review
title: Revisión de contenido de los proyectos
role: frontend
type: change
extends: "037"
---

# Revisión de contenido de los proyectos

## Description
Corrige textos tras la revisión del usuario, retira proyectos menores y publica las conclusiones.

## Requirements
- Nexo (tarjeta, resumen, subpágina): es la web de un proyecto de partido político. La auditoría pública y el currículum ciego son propuestas/funciones del partido, mostradas con datos de ejemplo; no afirmar auditoría en tiempo real.
- Nazaret336: web real del grupo scout del usuario (repo privado). Enlace https://nazaret336.org en lugar del de pruebas. La base la construyó él; ahora la gestionan otras dos personas. No "organiza la logística".
- scouttech-testing-fw: cubre web con Playwright; las pruebas Android con Appium están en desarrollo.
- Keyflow: plataforma para automatizar procesos y gestiones de inmobiliarias: web con email marketing, bot de soporte y acompañamiento a leads, bot para agentes y dueños. No es solo un scaffold.
- Retirar mambo-bot-v2, my-local-ai-implementation y claude-code-mods (tarjetas, datos, subpáginas, historial, sitemap).
- El usuario aprueba las conclusiones: se muestran en las subpáginas.

## Touches existing endpoints
no

## Done when
- Textos corregidos, 18 proyectos, conclusiones visibles (test Playwright).
- test.cjs is green.
