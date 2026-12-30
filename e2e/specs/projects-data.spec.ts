import { expect, test } from '@playwright/test';
import { isIP } from 'node:net';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '../../src/data/projects.data';

test('project data satisfies the catalogue requirements', () => {
  expect(PROJECTS_DATA).toHaveLength(18);
  expect(new Set(PROJECTS_DATA.map((project) => project.slug)).size).toBe(PROJECTS_DATA.length);

  for (const project of PROJECTS_DATA) {
    expect(PROJECT_CATEGORIES, project.slug).toContain(project.categoria);

    for (const field of ['problema', 'objetivo'] as const) {
      expect(project[field]?.trim(), `${project.slug}: ${field}`).toBeTruthy();
    }
    for (const field of ['comoFunciona', 'comoSeHizo'] as const) {
      expect(project[field]?.length ?? 0, `${project.slug}: ${field}`).toBeGreaterThan(0);
    }
    if (project.conclusiones?.length) {
      expect(project.conclusionesAprobadas, project.slug).toBe(true);
    }

    for (const { url } of project.extraRepos ?? []) {
      expect(url, project.slug).toMatch(/^https:\/\/github\.com\/hectorrdez\//);
    }

    if (project.repoUrl !== undefined) {
      expect(project.repoUrl, project.slug).toMatch(/^https:\/\/github\.com\/hectorrdez\//);
    } else {
      expect(project.caseStudy, project.slug).toBeDefined();
      for (const field of ['problema', 'solucion', 'resultado'] as const) {
        expect(project.caseStudy?.[field]?.trim(), `${project.slug}: ${field}`).toBeTruthy();
      }
    }

    const text = JSON.stringify(project);
    expect(text, project.slug).not.toMatch(/api[_-]?key|password|bearer|secret|\btoken\s*[:=]/i);
    expect(text, project.slug).not.toMatch(/DXC/i);
    expect(text, project.slug).not.toMatch(/http:\/\//i);
    if (project.repoUrl === undefined) {
      expect(text, project.slug).not.toMatch(/\.env/i);
      const addresses = text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b|(?=[a-f\d:.]*:)[a-f\d:.]+/gi) ?? [];
      expect(addresses.filter((address) => isIP(address) !== 0), project.slug).toEqual([]);
    }
  }

  for (const category of ['ia', 'testing'] as const) {
    expect(PROJECTS_DATA.some((project) => project.categoria === category && project.destacado), category).toBe(true);
  }
});

test('reviewed project descriptions reflect their current scope', () => {
  const project = (slug: string) => PROJECTS_DATA.find((item) => item.slug === slug);

  const nexo = project('nexo');
  expect(nexo).toBeDefined();
  expect(JSON.stringify(nexo)).not.toMatch(/tiempo real/i);
  expect(project('nazaret336')?.demoUrl).toBe('https://nazaret336.org');
  expect(project('keyflow')?.resumen).toMatch(/\bbots?\b/i);
  expect(project('keyflow')?.resumen).toMatch(/email marketing/i);
  expect(project('scouttech-testing-fw')?.resumen)
    .toMatch(/Android[^.!?]*en desarrollo|en desarrollo[^.!?]*Android/i);
});

test('refreshed catalogue respects repository visibility and exclusions', () => {
  for (const slug of ['jarvis-agent', 'mc-nazaret', 'custom-wallpaper']) {
    const project = PROJECTS_DATA.find((project) => project.slug === slug);
    expect(project, slug).toBeDefined();
    expect(project?.repoUrl, slug).toBeUndefined();
  }

  expect(PROJECTS_DATA.find((project) => project.slug === 'dragon-tui')?.repoUrl)
    .toBe('https://github.com/hectorrdez/dragon-tui');

  const slugs = PROJECTS_DATA.map((project) => project.slug);
  for (const slug of ['arbol-genealogico', 'tinder-automation', 'jira-helper']) {
    expect(slugs).not.toContain(slug);
  }
});
