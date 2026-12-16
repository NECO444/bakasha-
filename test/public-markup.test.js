import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("online reconnect status selector matches the game markup", async () => {
  const markup = await readFile(new URL("../public/index.html", import.meta.url), "utf8");

  assert.match(markup, /\bid="reconnecting-banner"/);
  assert.doesNotMatch(markup, /\bid="rGeconnecting-banner"/);
});
