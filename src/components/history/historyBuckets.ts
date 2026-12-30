import type { DayCount } from "../../data/history/types";

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BUCKETS = 40;

export type Granularity = "day" | "week" | "month" | "quarter" | "year";

const COARSER: Record<Granularity, Granularity | null> = {
  day: "week",
  week: "month",
  month: "quarter",
  quarter: "year",
  year: null,
};

const GRANULARITY_NOUN: Record<Granularity, string> = {
  day: "día",
  week: "semana",
  month: "mes",
  quarter: "trimestre",
  year: "año",
};

export interface ActivityBucket {
  start: number;
  /** Full period text, used in the readout, table and aria-label. */
  label: string;
  /** Short period text, used under the chart axis. */
  shortLabel: string;
  count: number;
}

export interface ActivitySeries {
  granularity: Granularity;
  granularityNoun: string;
  buckets: ActivityBucket[];
  max: number;
}

const fmtDay = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const fmtDayShort = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const fmtMonth = new Intl.DateTimeFormat("es-ES", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const fmtMonthShort = new Intl.DateTimeFormat("es-ES", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "YYYY-MM-DD" -> UTC midnight ms. UTC everywhere avoids timezone shifts. */
export function parseIsoDate(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export function formatIsoDate(iso: string): string {
  return fmtDay.format(parseIsoDate(iso));
}

function startOf(ms: number, granularity: Granularity): number {
  const date = new Date(ms);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  switch (granularity) {
    case "day":
      return ms;
    case "week": {
      // ISO weeks: Monday is the first day.
      const sinceMonday = (date.getUTCDay() + 6) % 7;
      return ms - sinceMonday * DAY_MS;
    }
    case "month":
      return Date.UTC(year, month, 1);
    case "quarter":
      return Date.UTC(year, Math.floor(month / 3) * 3, 1);
    case "year":
      return Date.UTC(year, 0, 1);
  }
}

function nextStart(start: number, granularity: Granularity): number {
  const date = new Date(start);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  switch (granularity) {
    case "day":
      return start + DAY_MS;
    case "week":
      return start + 7 * DAY_MS;
    case "month":
      return Date.UTC(year, month + 1, 1);
    case "quarter":
      return Date.UTC(year, month + 3, 1);
    case "year":
      return Date.UTC(year + 1, 0, 1);
  }
}

function bucketStarts(first: number, last: number, granularity: Granularity): number[] {
  const starts: number[] = [];
  for (
    let start = startOf(first, granularity);
    start <= last;
    start = nextStart(start, granularity)
  ) {
    starts.push(start);
  }
  return starts;
}

function labelsFor(start: number, granularity: Granularity) {
  const date = new Date(start);
  switch (granularity) {
    case "day":
      return { label: fmtDay.format(start), shortLabel: fmtDay.format(start) };
    case "week":
      return {
        label: `Semana del ${fmtDay.format(start)}`,
        shortLabel: fmtDayShort.format(start),
      };
    case "month":
      return { label: fmtMonth.format(start), shortLabel: fmtMonthShort.format(start) };
    case "quarter": {
      const text = `T${Math.floor(date.getUTCMonth() / 3) + 1} ${date.getUTCFullYear()}`;
      return { label: text, shortLabel: text };
    }
    case "year": {
      const text = String(date.getUTCFullYear());
      return { label: text, shortLabel: text };
    }
  }
}

/**
 * Buckets the daily counts so the axis is linear in time: every period between
 * the first and last commit exists, even when empty.
 */
export function buildActivity(
  byDay: DayCount[],
  first: string,
  last: string,
): ActivitySeries {
  const firstMs = parseIsoDate(first);
  const lastMs = parseIsoDate(last);
  const spanDays = Math.round((lastMs - firstMs) / DAY_MS) + 1;

  let granularity: Granularity =
    spanDays <= 31 ? "day" : spanDays <= 182 ? "week" : "month";
  let starts = bucketStarts(firstMs, lastMs, granularity);
  let coarser: Granularity | null = COARSER[granularity];
  while (starts.length > MAX_BUCKETS && coarser) {
    granularity = coarser;
    starts = bucketStarts(firstMs, lastMs, granularity);
    coarser = COARSER[granularity];
  }

  const totals = new Map<number, number>();
  for (const [date, count] of byDay) {
    const key = startOf(parseIsoDate(date), granularity);
    totals.set(key, (totals.get(key) ?? 0) + count);
  }

  const buckets = starts.map((start) => ({
    start,
    ...labelsFor(start, granularity),
    count: totals.get(start) ?? 0,
  }));

  return {
    granularity,
    granularityNoun: GRANULARITY_NOUN[granularity],
    buckets,
    max: Math.max(1, ...buckets.map((bucket) => bucket.count)),
  };
}

export function formatCommits(count: number): string {
  return count === 1 ? "1 commit" : `${count} commits`;
}
