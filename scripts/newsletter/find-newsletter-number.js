// Find the most recent newsletter number and return the next one.
// Usage: node scripts/newsletter find-newsletter-number
// Outputs: the next newsletter number.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { contentDir } from "./url-utils.js";

const FRONTMATTER_RE = /^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/;
/** Matches the frontmatter title a newsletter is numbered by. */
const NEWSLETTER_TITLE_RE = /^title:\s*["']?Newsletter\s*#(\d+)/m;
const YEAR_DIR_RE = /^\d{4}$/;
const TWO_DIGIT_DIR_RE = /^\d{2}$/;

/**
 * listDirsDesc returns dir's subdirectory names matching re, sorted descending.
 * @param {string} dir
 * @param {RegExp} re
 * @returns {string[]}
 */
function listDirsDesc(dir, re) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((e) => re.test(e.name))
    .map((e) => e.name)
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
}

/**
 * newsletterNumber reads N from a post's "Newsletter #N" title. Only the title
 * counts: other posts may mention a newsletter in their text.
 * @param {string} content
 * @returns {number} 0 when the post is not a numbered newsletter
 */
export function newsletterNumber(content) {
  const front = FRONTMATTER_RE.exec(content);
  const m = front === null ? null : NEWSLETTER_TITLE_RE.exec(front[1]);
  return m === null ? 0 : Number.parseInt(m[1], 10);
}

/**
 * extractNewsletterNumber reads the newsletter number of the post at path.
 * @param {string} path
 * @returns {number}
 */
function extractNewsletterNumber(path) {
  let content;
  try {
    content = readFileSync(path, "utf8");
  } catch {
    return 0;
  }
  return newsletterNumber(content);
}

/**
 * findMostRecentNewsletter scans year/month/day directories newest-first for
 * the highest newsletter number.
 * @returns {number}
 */
export function findMostRecentNewsletter() {
  let maxNumber = 0;
  for (const year of listDirsDesc(contentDir(), YEAR_DIR_RE)) {
    const yearDir = join(contentDir(), year);
    for (const month of listDirsDesc(yearDir, TWO_DIGIT_DIR_RE)) {
      const monthDir = join(yearDir, month);
      for (const day of listDirsDesc(monthDir, TWO_DIGIT_DIR_RE)) {
        const n = extractNewsletterNumber(join(monthDir, day, "index.vi.md"));
        if (n > maxNumber) maxNumber = n;
      }
    }
    // Early exit: a newsletter found in this year — no need to go further back.
    if (maxNumber > 0) break;
  }
  return maxNumber;
}

/**
 * @param {string[]} _args
 * @returns {Promise<void>}
 */
export async function runFindNewsletterNumber(_args) {
  process.stdout.write(String(findMostRecentNewsletter() + 1) + "\n");
}
