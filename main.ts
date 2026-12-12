// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// Deterministically writes one line to /output/entry.txt: a Yelp-style
// review of the owner's 2am life choices, told first-person by the noodle
// packet itself. Node 22 standard library only, no dependencies, no
// randomness, no clock, no network — same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// The line is composed from auditable parts, one beat each:
//
// 1. rating    — the star rating lands first, Yelp-style, before any setup.
// 2. setup     — packet first-person voice: it had one noble job, waiting
//                in the earthquake kit for a genuine disaster.
// 3. crisis    — the exact night detail: 2:14am, and the "disaster" that
//                finally qualified was a text from his ex. "that counted"
//                is the packet's deadpan verdict on his priorities.
// 4. sacrifice — the packet gets spent on the non-emergency, boiled in
//                the kettle like it was never reserve stock at all.
// 5. payoff    — the funniest clause as consequence: the kit is now
//                depleted, so a real quake tonight means eating batteries.
const parts = [
  "★★☆☆☆",
  "Two years I waited in the earthquake kit for a real disaster;",
  "at 2:14am his ex texted 'u up?', that counted,",
  "he boiled me in the kettle",
  "— if the ground shakes tonight, dinner is batteries.",
];

const line = parts.join(" ");

// Gate asserts: exactly one line, 1-199 characters.
assert.ok(line.length >= 1 && line.length <= 199, `length ${line.length} out of 1-199`);
assert.ok(!/[\r\n]/.test(line), "entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(`${line} (${line.length} chars)`);
