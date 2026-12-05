import { mkdirSync, writeFileSync } from "node:fs";

// The Headline From Crypto's Last Day.
// An obituary-style front-page headline: crypto dies young (born 2009,
// gone 2026), and the mourners are asked for the one thing crypto
// could never be — cash.
const HEADLINE =
  "Crypto Dies at 17; Family Asks That in Lieu of Flowers, You Send Cash";

// Gate: the headline must be 1-200 chars, a single line, and non-blank.
if (
  HEADLINE.length < 1 ||
  HEADLINE.length > 200 ||
  HEADLINE.includes("\n") ||
  HEADLINE.trim().length === 0
) {
  throw new Error("Invalid HEADLINE: must be 1-200 chars, single line, non-blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
