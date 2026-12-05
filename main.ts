import { mkdirSync, writeFileSync } from "node:fs";

// The Headline From Crypto's Last Day.
// An obituary-style front-page headline: crypto dies young (born 2009,
// gone 2026), and the mourners are asked for the one thing crypto
// could never be — cash.
const HEADLINE =
  "Crypto Dies at 17; Family Asks That in Lieu of Flowers, You Send Cash";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
