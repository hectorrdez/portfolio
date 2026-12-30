// Shape of the generated files in this folder (written by scripts/generate-history.mjs).
// Private projects expose aggregates only: no messages, hashes, repo/branch/file names or authors.

export const COMMIT_TYPES = [
  'feat',
  'fix',
  'docs',
  'test',
  'chore',
  'refactor',
  'style',
  'ci',
  'build',
  'perf',
  'other',
] as const;

export type CommitType = (typeof COMMIT_TYPES)[number];

/** [YYYY-MM-DD, commitCount], ascending by date. */
export type DayCount = [string, number];

interface HistoryCommon {
  slug: string;
  total: number;
  /** YYYY-MM-DD of the oldest commit. */
  first: string;
  /** YYYY-MM-DD of the newest commit. */
  last: string;
  byDay: DayCount[];
  byType: Record<string, number>;
}

export interface PublicCommit {
  /** YYYY-MM-DD */
  date: string;
  /** Subject line only, emails stripped. */
  message: string;
  /** 7-character short hash. */
  hash: string;
  url: string;
}

export interface PublicProjectHistory extends HistoryCommon {
  visibility: 'public';
  /** Newest first. */
  commits: PublicCommit[];
}

export interface PrivateProjectHistory extends HistoryCommon {
  visibility: 'private';
}

export type ProjectHistory = PublicProjectHistory | PrivateProjectHistory;
