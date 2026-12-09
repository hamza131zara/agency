import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const CSS_ROOT = fileURLToPath(new URL("../assets/css/", import.meta.url));

async function collectStylesheets(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectStylesheets(absolutePath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".css")) files.push(absolutePath);
  }
  return files;
}

function findDelimiterErrors(source) {
  const pairs = { "}": "{", ")": "(", "]": "[" };
  const stack = [];
  const errors = [];
  let quote = null;
  let comment = false;
  let escaped = false;

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];

    if (comment) {
      if (char === "*" && next === "/") {
        comment = false;
        index += 1;
      }
      continue;
    }

    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === "\\\\") {
        escaped = true;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }

    if (char === "/" && next === "*") {
      comment = true;
      index += 1;
      continue;
    }
    if (char === "'" || char === '"') {
      quote = char;
      continue;
    }
    if (char === "\\\\") {
      index += 1;
      continue;
    }

    if (char === "{" || char === "(" || char === "[") {
      stack.push({ char, index });
      continue;
    }
    if (Object.hasOwn(pairs, char)) {
      const open = stack.pop();
      if (!open || open.char !== pairs[char]) {
        errors.push({ index, found: char, opened: open?.char ?? null });
      }
    }
  }

  return { stack, errors, comment, quote };
}

function locationAt(source, index) {
  const before = source.slice(0, index);
  const lines = before.split("\\n");
  return `${lines.length}:${lines.at(-1).length + 1}`;
}

test("all site stylesheets have balanced CSS blocks and functions", async () => {
  const files = await collectStylesheets(CSS_ROOT);
  assert.ok(files.length > 0, "no CSS files were found");

  for (const file of files) {
    const source = await readFile(file, "utf8");
    const result = findDelimiterErrors(source);
    const relative = path.relative(path.dirname(CSS_ROOT), file).split(path.sep).join("/");

    assert.equal(result.comment, false, `${relative}: unterminated CSS comment`);
    assert.equal(result.quote, null, `${relative}: unterminated CSS string`);
    assert.deepEqual(
      result.errors,
      [],
      `${relative}: mismatched CSS delimiter at ${result.errors.map(item => locationAt(source, item.index)).join(", ")}`
    );
    assert.equal(
      result.stack.length,
      0,
      `${relative}: unclosed CSS delimiter(s): ${result.stack.map(item => `${item.char} at ${locationAt(source, item.index)}`).join(", ")}`
    );
  }
});
