import assert from "node:assert/strict";
import { test } from "node:test";
import { formatBytes, formatSpeed } from "../dist/bytes.js";

test("zero, negative and non-finite all render as 0 B rather than NaN", () => {
  // log(0) is -Infinity and log(negative) is NaN; either indexes UNITS out of
  // bounds and puts "NaN undefined" on screen.
  for (const input of [0, -1, -1024, NaN, Infinity, -Infinity]) {
    assert.equal(formatBytes(input), "0 B", `input ${input}`);
  }
});

test("bytes are whole — a fractional byte is a rounding artefact", () => {
  assert.equal(formatBytes(1), "1 B");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(1023), "1023 B");
});

test("binary is the default, and is what four of the five fleet copies did", () => {
  assert.equal(formatBytes(1024), "1.0 KB");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(1048576), "1.0 MB");
  assert.equal(formatBytes(1073741824), "1.0 GB");
});

test("decimal base matches what macOS Finder reports", () => {
  assert.equal(formatBytes(1000, { base: 1000 }), "1.0 KB");
  assert.equal(formatBytes(1500000, { base: 1000 }), "1.5 MB");
  // The whole point: the same byte count reads differently under each convention.
  // NOT true at every value — at toFixed(1) the 4.9% gap at MB rounds away and both
  // render "1.0 MB". It shows at GB, where the gap has compounded to 7.4%.
  assert.equal(formatBytes(1073741824, { base: 1024 }), "1.0 GB");
  assert.equal(formatBytes(1073741824, { base: 1000 }), "1.1 GB");
  // ...or at MB with enough precision to see it.
  assert.equal(formatBytes(1048576, { base: 1024, precision: 2 }), "1.00 MB");
  assert.equal(formatBytes(1048576, { base: 1000, precision: 2 }), "1.05 MB");
});

test("trimZeros reproduces the ios-apps formatFileSize shape", () => {
  assert.equal(formatBytes(1048576, { trimZeros: true, precision: 2 }), "1 MB");
  assert.equal(formatBytes(1572864, { trimZeros: true, precision: 2 }), "1.5 MB");
  assert.equal(formatBytes(1234567, { trimZeros: true, precision: 2 }), "1.18 MB");
});

test("precision applies to KB and above only", () => {
  assert.equal(formatBytes(1536, { precision: 0 }), "2 KB");
  assert.equal(formatBytes(1536, { precision: 3 }), "1.500 KB");
  assert.equal(formatBytes(999, { precision: 3 }), "999 B", "bytes stay whole");
});

test("the unit ladder clamps instead of running off the end", () => {
  // 1024^6 would index past PB; without the clamp this is "NaN undefined".
  const huge = Math.pow(1024, 7);
  assert.ok(formatBytes(huge).endsWith(" PB"), formatBytes(huge));
  assert.ok(!formatBytes(huge).includes("undefined"));
  assert.ok(!formatBytes(huge).includes("NaN"));
});

test("formatSpeed carries the same options so a progress line cannot mix bases", () => {
  assert.equal(formatSpeed(1536), "1.5 KB/s");
  assert.equal(formatSpeed(1500000, { base: 1000 }), "1.5 MB/s");
  assert.equal(formatSpeed(0), "0 B/s");
});
