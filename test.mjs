import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const html = readFileSync(new URL("index.html", import.meta.url), "utf8");
const logic = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const get = (names) => vm.runInThisContext(`(() => { ${logic}\nreturn { ${names} }; })()`);

test("both languages have every text that the page uses", () => {
  const { TEXT } = get("TEXT");
  assert.deepEqual(Object.keys(TEXT.de).sort(), Object.keys(TEXT.en).sort());
  const used = [...html.matchAll(/data-(?:t|ph)="(\w+)"|\bt\("(\w+)"\)/g)];
  for (const [, inPage, inScript] of used) assert.ok(TEXT.en[inPage ?? inScript], inPage ?? inScript);
});

test("the page loads nothing from the internet and is not allowed to", () => {
  assert.match(html, /Content-Security-Policy" content="default-src 'none'/);
  assert.doesNotMatch(html, /(?:src|href)="(?:https?:)?\/\//);
});

const { fitSize, newName, formatBytes } = get("fitSize, newName, formatBytes");

test("photos keep their proportions", () => {
  assert.deepEqual(fitSize(4000, 3000, 1920), { width: 1920, height: 1440 });
  assert.deepEqual(fitSize(3000, 4000, 1280), { width: 960, height: 1280 });
});

test("small photos are not enlarged", () => {
  assert.deepEqual(fitSize(800, 600, 1920), { width: 800, height: 600 });
  assert.deepEqual(fitSize(4000, 3000, 0), { width: 4000, height: 3000 });
});

test("a very thin image keeps at least one pixel", () => {
  assert.deepEqual(fitSize(10000, 1, 1280), { width: 1280, height: 1 });
});

test("names of the new files", () => {
  assert.equal(newName("beach.PNG"), "beach-small.jpg");
  assert.equal(newName("my.summer.photo.jpeg"), "my.summer.photo-small.jpg");
  assert.equal(newName("photo"), "photo-small.jpg");
  assert.equal(newName(".png"), "image-small.jpg");
});

test("file sizes", () => {
  assert.equal(formatBytes(4200, "en"), "4.2 KB");
  assert.equal(formatBytes(350000, "en"), "350 KB");
  assert.equal(formatBytes(2450000, "de"), "2,5 MB");
});
