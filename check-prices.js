#!/usr/bin/env node
/* Dependency-free check for the year-of-cost math and the 19 / 19 reading split. */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { money, priceYear } = require("./price.js");

const desk = fs.readFileSync(path.join(__dirname, "desk.js"), "utf8");
const readTrue = (desk.match(/read:\s*true/g) || []).length;
const readFalse = (desk.match(/read:\s*false/g) || []).length;
assert.strictEqual(readTrue, 19, "expected 19 programs re-read on 1 Dec 2026");
assert.strictEqual(readFalse, 19, "expected 19 programs still on the 25 Nov field guide");

const defaultStack = priceYear({
  seats: 10,
  assistant: "claude",
  lmic: false,
  office: "basic",
  copilot: false,
  workspace: "free",
  canva: true,
});
assert.strictEqual(defaultStack.year, 96000);
assert.strictEqual(money(defaultStack.year), "$960");

const plusAlone = priceYear({
  seats: 10,
  assistant: "none",
  lmic: false,
  office: "none",
  copilot: false,
  workspace: "plus",
  canva: false,
});
assert.strictEqual(plusAlone.year, 88800);
assert.strictEqual(money(plusAlone.year), "$888");

const both = priceYear({
  seats: 10,
  assistant: "both",
  lmic: false,
  office: "basic",
  copilot: false,
  workspace: "free",
  canva: true,
});
assert.strictEqual(both.year, 192000);
assert.strictEqual(money(both.year), "$1,920");

const index = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
assert.ok(index.includes('id="jobs"'), "job map section missing");
assert.ok(index.includes('id="offer"'), "consulting close missing");
assert.ok(index.includes("https://www.linkedin.com/in/devarshan"), "LinkedIn link missing");
assert.ok(desk.includes('id: "copy-packet"') || desk.includes("copy-packet"), "board packet copy control missing");
assert.ok(desk.includes("packetText"), "board packet text helper missing");
assert.ok(!index.includes("\u2014"), "em dash found in index.html");
assert.ok(!desk.includes("\u2014"), "em dash found in desk.js");

console.log("check-prices: ok");
console.log("  19 re-read, 19 prior");
console.log("  default 10-person stack: $960");
console.log("  Workspace Plus alone: $888");
console.log("  both assistants: $1,920");
