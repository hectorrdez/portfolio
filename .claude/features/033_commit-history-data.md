---
id: "033"
slug: commit-history-data
title: Datos del historial de commits
role: frontend
type: feature
extends: null
---

# Datos del historial de commits

## Description
Script que lee los repos locales y genera datos estáticos del historial de cada proyecto para pintarlo en su subpágina. Los datos se commitean porque el build en Docker no tiene acceso a los repos.

## Requirements
- Script Node sin dependencias en `scripts/`, salida en `src/data/history/`, ejecutable a mano.
- Un proyecto con varios repos agrega todos ellos (mapa explícito slug -> rutas; lista blanca, nunca escanear la carpeta entera).
- Público: fecha, mensaje, hash corto y enlace. Privado: SOLO agregados (commits por día, totales, tipos feat/fix/...); ni mensajes, ni hashes, ni nombres de rama o archivo.
- Nunca incluir emails ni nombres de autores. La visibilidad por defecto es privado.
- Depende de la 032.

## Touches existing endpoints
no

## Done when
- Cada proyecto con repo git tiene su JSON; un test comprueba que los de proyectos privados no contienen mensajes, hashes ni emails.
- test.cjs is green (the real gate; mark-ended.cjs enforces it).
