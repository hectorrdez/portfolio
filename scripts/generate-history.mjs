// Generates static commit-history JSON per project slug into src/data/history/.
// Plain Node, no dependencies. Run by hand: `npm run history`.
//
// Reads ONLY the repos listed in ALLOWLIST (never scans directories), uses
// execFileSync with argv arrays (no shell), reads HEAD only, and never reads
// author names/emails (%ad, %s, %H only).

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
// scripts/ -> portfolio/ -> proyectos/
const ROOT = path.resolve(SCRIPT_DIR, '..', '..');
const OUT_DIR = path.resolve(SCRIPT_DIR, '..', 'src', 'data', 'history');

const GITHUB_USER = 'hectorrdez';

// Explicit allowlist. Paths are relative to ROOT (F:\proyectos).
// Public repos need `github` (repo name on GitHub, used for commit URLs).
const ALLOWLIST = [
  // ---- public ----
  { slug: 'portfolio', visibility: 'public', repos: [{ path: 'portfolio', github: 'portfolio' }] },
  { slug: 'scouttech-ui', visibility: 'public', repos: [{ path: 'ecosistema-scouttech/05-scouttech-ui', github: 'scouttech-ui' }] },
  { slug: 'dragon-tui', visibility: 'public', repos: [{ path: 'dragon-tui', github: 'dragon-tui' }] },
  {
    slug: 'home-control',
    visibility: 'public',
    repos: [
      { path: 'home-control/home-control-backend', github: 'home-control-backend' },
      { path: 'home-control/home-control-frontend', github: 'home-control-frontend' },
    ],
  },

  // ---- private (aggregates only) ----
  { slug: 'dev-harness-skills', visibility: 'private', repos: [{ path: 'dev-harness-skills' }] },
  {
    slug: 'scouttech-ecosistema',
    visibility: 'private',
    repos: [
      '01-scouttech-frontend',
      '02-scoutgroup-frontend',
      '03-scoutlog-frontend',
      '04-scoutpulse-frontend',
      '06-scouttech-api',
      '10-scouttech-ci',
      '11-scoutmap-frontend',
      '12-scoutride-frontend',
    ].map((d) => ({ path: `ecosistema-scouttech/${d}` })),
  },
  { slug: 'scoutconnect-mobile', visibility: 'private', repos: [{ path: 'ecosistema-scouttech/08-scoutconnect-mobile' }] },
  { slug: 'scouttech-testing-fw', visibility: 'private', repos: [{ path: 'ecosistema-scouttech/09-scouttech-testing' }] },
  { slug: 'scouttech-api-testing', visibility: 'private', repos: [{ path: 'ecosistema-scouttech/07-scouttech-api-testing' }] },
  {
    slug: 'keyflow',
    visibility: 'private',
    repos: [
      'keyflow',
      'keyflow-backend-testing',
      'keyflow-ci',
      'keyflow-frontend',
      'keyflow-frontend-testing',
      'keyflow-gateway',
      'keyflow-scaffold-backend',
      'keyflow-scaffold-backend-testing',
      'keyflow-scaffold-frontend',
      'keyflow-scaffold-frontend-testing',
      'keyflow-ui',
    ].map((d) => ({ path: `keyflow/${d}` })),
  },
  {
    slug: 'auraestates',
    visibility: 'private',
    repos: [
      'auraestates-api',
      'auraestates-api-testing',
      'auraestates-frontend',
      'auraestates-static-frontend',
    ].map((d) => ({ path: `auraestates/${d}` })),
  },
  { slug: 'jarvis-agent', visibility: 'private', repos: [{ path: 'jarvis-agent' }] },
  {
    slug: 'mc-nazaret',
    visibility: 'private',
    repos: [
      'server-mc-nazaret-backend',
      'server-mc-nazaret-backend-testing',
      'server-mc-nazaret-frontend',
      'server-mc-nazaret-frontend-testing',
    ].map((d) => ({ path: `mc-nazaret/${d}` })),
  },
  {
    slug: 'custom-wallpaper',
    visibility: 'private',
    repos: [{ path: 'custom-wallpaper/agent' }, { path: 'custom-wallpaper/display' }],
  },
  { slug: 'nazaret336', visibility: 'private', repos: [{ path: 'nazaret336-frontend' }] },
];

// byType keys: fixed whitelist, never raw text.
const TYPE_KEYS = ['feat', 'fix', 'docs', 'test', 'chore', 'refactor', 'style', 'ci', 'build', 'perf', 'other'];
const CONVENTIONAL_RE = /^(feat|fix|docs|test|chore|refactor|style|ci|build|perf)(\([^()\n]*\))?!?:/i;
const HARNESS_RE = /^\d{3} [a-z0-9][a-z0-9-]*: /;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;

function classify(subject) {
  if (/^merge\b/i.test(subject)) return 'other';
  const m = CONVENTIONAL_RE.exec(subject);
  if (m) return m[1].toLowerCase();
  if (HARNESS_RE.test(subject)) return 'feat';
  return 'other';
}

function cleanMessage(subject) {
  return subject.replace(EMAIL_RE, '').replace(/\s+/g, ' ').trim();
}

function validateAllowlist() {
  const seen = new Set();
  for (const entry of ALLOWLIST) {
    if (!SLUG_RE.test(entry.slug)) throw new Error(`invalid slug: ${entry.slug}`);
    if (seen.has(entry.slug)) throw new Error(`duplicate slug: ${entry.slug}`);
    seen.add(entry.slug);
    if (entry.visibility !== 'public' && entry.visibility !== 'private') {
      throw new Error(`invalid visibility for ${entry.slug}`);
    }
    for (const repo of entry.repos) {
      if (entry.visibility === 'public' && !repo.github) {
        throw new Error(`public repo without github name: ${entry.slug} ${repo.path}`);
      }
    }
  }
}

// Returns [{ repo, commits: [{ hash, date, subject }] }] for the repo's HEAD.
// Returns null (with a warning) when the repo is missing or unreadable.
// publishedOnly: keep just commits already on origin, so public links never 404
// and unpushed messages are not published.
function readRepoLog(slug, repo, publishedOnly) {
  const abs = path.join(ROOT, repo.path);
  if (!existsSync(abs)) {
    console.warn(`[${slug}] skip: path missing: ${repo.path}`);
    return null;
  }
  let out;
  try {
    out = execFileSync(
      'git',
      ['-C', abs, 'log', '--no-color', '--date=short', '--format=%H%x1f%ad%x1f%s%x1e', 'HEAD'],
      { encoding: 'utf8', windowsHide: true, maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] },
    );
  } catch {
    console.warn(`[${slug}] skip: not a readable git repo (or no commits): ${repo.path}`);
    return null;
  }
  const published = publishedOnly
    ? new Set(
        execFileSync('git', ['-C', abs, 'rev-list', '--remotes=origin'], {
          encoding: 'utf8', windowsHide: true, maxBuffer: 256 * 1024 * 1024,
        }).split('\n'),
      )
    : null;
  const commits = [];
  for (const record of out.split('\x1e')) {
    const text = record.replace(/^\n+/, '');
    if (!text) continue;
    const [hash, date, subject = ''] = text.split('\x1f');
    if (!/^[0-9a-f]{40,64}$/.test(hash) || !DATE_RE.test(date)) {
      throw new Error(`unexpected git log output for ${repo.path}`);
    }
    if (published && !published.has(hash)) continue;
    commits.push({ hash, date, subject });
  }
  return { repo, commits };
}

function compareCommits(a, b) {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1; // newest first
  if (a.hash !== b.hash) return a.hash < b.hash ? -1 : 1;
  return 0;
}

function buildHistory(entry, perRepo) {
  const all = [];
  for (const { repo, commits } of perRepo) {
    for (const c of commits) all.push({ ...c, repo });
  }
  all.sort(compareCommits);

  const dayCounts = new Map();
  const byType = Object.fromEntries(TYPE_KEYS.map((k) => [k, 0]));
  for (const c of all) {
    dayCounts.set(c.date, (dayCounts.get(c.date) ?? 0) + 1);
    byType[classify(c.subject)] += 1;
  }
  const byDay = [...dayCounts.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const typeCounts = Object.fromEntries(TYPE_KEYS.filter((k) => byType[k] > 0).map((k) => [k, byType[k]]));

  const base = {
    slug: entry.slug,
    visibility: entry.visibility,
    total: all.length,
    first: byDay.length ? byDay[0][0] : null,
    last: byDay.length ? byDay[byDay.length - 1][0] : null,
    byDay,
    byType: typeCounts,
  };

  if (entry.visibility === 'public') {
    base.commits = all.map((c) => ({
      date: c.date,
      message: cleanMessage(c.subject),
      hash: c.hash.slice(0, 7),
      url: `https://github.com/${GITHUB_USER}/${c.repo.github}/commit/${c.hash}`,
    }));
  }
  return base;
}

function main() {
  validateAllowlist();
  mkdirSync(OUT_DIR, { recursive: true });

  for (const entry of ALLOWLIST) {
    const perRepo = [];
    for (const repo of entry.repos) {
      const res = readRepoLog(entry.slug, repo, entry.visibility === 'public');
      if (res) perRepo.push(res);
    }

    const total = perRepo.reduce((n, r) => n + r.commits.length, 0);
    const outFile = path.join(OUT_DIR, `${entry.slug}.json`);
    if (total === 0) {
      if (existsSync(outFile)) rmSync(outFile);
      console.log(`${entry.slug}: 0 commits, no file (${entry.visibility})`);
      continue;
    }

    const data = buildHistory(entry, perRepo);
    writeFileSync(outFile, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
    console.log(`${entry.slug}: ${data.total} commits from ${perRepo.length}/${entry.repos.length} repos (${entry.visibility})`);
  }
}

main();
