import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// Run after pnpm build so the root layout and the 404 are rendered together.
test("the static 404 has one descriptive title and a main landmark", async () => {
  const html = await readFile(".next/server/app/_not-found.html", "utf8");
  const titles = html.match(/<title>[^<]*<\/title>/g) ?? [];
  assert.equal(titles.length, 1);
  assert.match(titles[0], /404|not found/i);
  assert.match(html, /<main\b/);
});
