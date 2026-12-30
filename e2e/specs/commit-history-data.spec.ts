import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const historyDirectory = new URL("../../src/data/history/", import.meta.url);
const files = readdirSync(historyDirectory).filter((file) => file.endsWith(".json"));
const publicSlugs = ["dragon-tui", "home-control", "portfolio", "scouttech-ui"];
const privateKeys = ["byDay", "byType", "first", "last", "slug", "total", "visibility"];
const commitTypes = new Set([
  "feat", "fix", "docs", "test", "chore", "refactor", "style", "ci", "build", "perf", "other",
]);
const emailAddress = /[^\s@"<>;,]+@[^\s@"<>;,]+/;
const hexHash = /(?<![a-f\d])(?:[a-f\d]{40}|[a-f\d]{7})(?![a-f\d])/i;

const histories = files.map((file) => {
  const raw = readFileSync(new URL(file, historyDirectory), "utf8");
  return { file, raw, history: JSON.parse(raw) };
});

test("only allowlisted histories are public and excluded projects have no history", () => {
  const actualPublicSlugs = histories
    .filter(({ history }) => history.visibility === "public")
    .map(({ history }) => history.slug);
  expect(actualPublicSlugs.sort()).toEqual(publicSlugs);

  for (const slug of ["arbol-genealogico", "tinder-automation", "jira-helper"]) {
    expect(files).not.toContain(`${slug}.json`);
    expect(histories.some(({ history }) => history.slug === slug)).toBe(false);
  }
});

for (const { file, raw, history } of histories) {
  test(`${file} follows its visibility and aggregation contract`, () => {
    expect(history.slug).toBe(file.slice(0, -".json".length));
    const isPublic = publicSlugs.includes(history.slug);
    expect(history.visibility).toBe(isPublic ? "public" : "private");

    if (isPublic) {
      expect(Array.isArray(history.commits)).toBe(true);
      expect(history.commits).toHaveLength(history.total);
      for (const commit of history.commits) {
        expect(commit.url).toMatch(/^https:\/\/github\.com\/hectorrdez\//);
      }
      const emailFree = (key: string, value: unknown) => {
        expect(emailAddress.test(key), "Object key contains an email address").toBe(false);
        if (typeof value === "string") {
          expect(emailAddress.test(value), "String value contains an email address").toBe(false);
        }
        return value;
      };
      JSON.stringify(history, emailFree);
    } else {
      expect(Object.keys(history).sort()).toEqual(privateKeys);
      expect(raw.includes("@"), "Private JSON contains @").toBe(false);
      expect(/http/i.test(raw), "Private JSON contains http").toBe(false);
      expect(hexHash.test(raw), "Private JSON contains a hex hash").toBe(false);
    }

    expect(Object.keys(history.byType).filter((type) => !commitTypes.has(type))).toEqual([]);
    expect(history.byDay.reduce((sum: number, [, count]: [string, number]) => sum + count, 0))
      .toBe(history.total);
    expect(Object.values<number>(history.byType).reduce((sum, count) => sum + count, 0))
      .toBe(history.total);
  });
}
