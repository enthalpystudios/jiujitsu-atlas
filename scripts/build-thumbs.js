#!/usr/bin/env node
/* Builds 360px grid thumbnails next to every card frame:
     cards/<id>/01.jpg -> cards/<id>/01.thumb.jpg
   Grids and lists use the thumb; the stage and modal use the full frame.
   No dependencies beyond macOS `sips`.

     node scripts/build-thumbs.js
     node scripts/build-thumbs.js --force
     node scripts/build-thumbs.js --only=nage.o-soto-gari
*/
"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const CARDS = path.join(ROOT, "cards");
const SIPS = "/usr/bin/sips";
const SIZE = 360;
const QUALITY = 72;
const ARGS = {};
process.argv.slice(2).forEach((arg) => {
  const m = arg.match(/^--([^=]+)(?:=(.*))?$/);
  if (m) ARGS[m[1]] = m[2] == null ? true : m[2];
});

if (!fs.existsSync(SIPS)) {
  console.error("build-thumbs: sips not found (macOS only)");
  process.exit(1);
}

const only = ARGS.only ? String(ARGS.only).replace(/^cards\//, "").split("/")[0] : null;
const dirs = fs
  .readdirSync(CARDS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && (!only || entry.name === only))
  .map((entry) => entry.name);

let built = 0;
let kept = 0;
for (const dir of dirs) {
  const full = path.join(CARDS, dir);
  for (const name of fs.readdirSync(full)) {
    if (!/\.jpe?g$/i.test(name) || /\.thumb\.jpe?g$/i.test(name)) continue;
    const src = path.join(full, name);
    const dst = path.join(full, name.replace(/\.jpe?g$/i, ".thumb.jpg"));
    if (!ARGS.force && fs.existsSync(dst) && fs.statSync(dst).mtimeMs >= fs.statSync(src).mtimeMs) {
      kept += 1;
      continue;
    }
    execFileSync(
      SIPS,
      ["-Z", String(SIZE), "-s", "format", "jpeg", "-s", "formatOptions", String(QUALITY), src, "--out", dst],
      { stdio: "ignore" }
    );
    built += 1;
  }
}

console.log("thumbs: " + built + " built, " + kept + " kept");
