import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtemp, readdir } from "node:fs/promises";
import { join } from "node:path";
import { submission } from "../src/lib/submission.ts";
import { snapshot } from "../src/lib/sqlite-backup.ts";

function send(body, headers = {}, kind = "newsletter") {
  return submission(
    new Request("http://localhost", {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body,
    }),
    kind,
  );
}
assert.equal(
  (await send("{}", { "sec-fetch-site": "cross-site" })).status,
  403,
);
assert.equal((await send("{}", { "content-type": "text/plain" })).status, 415);
assert.equal((await send('{"website":"spam"}')).status, 400);
assert.equal((await send("x".repeat(2049))).status, 413);
assert.equal((await send("invalid")).status, 400);
assert.deepEqual(await send('{"website":""}'), { website: "" });
assert.deepEqual(await send("{}"), {});
const limited = await send("{}");
assert.equal(limited.status, 429);
assert(Number(limited.headers.get("retry-after")) > 0);
assert.deepEqual(await send("{}", {}, "inquiries"), {});

const dir = await mkdtemp(join(".next", "operations-"));
const db = new DatabaseSync(join(dir, "site.sqlite"));
db.exec(
  "PRAGMA journal_mode=WAL; CREATE TABLE sample(value TEXT); INSERT INTO sample VALUES ('test')",
);
const copies = join(dir, "backups");
for (let i = 1; i <= 16; i++)
  await snapshot(db, copies, new Date(Date.UTC(2026, 0, i)));
db.close();
const files = (await readdir(copies)).sort();
assert.equal(files.length, 14);
assert.equal(files[0], "site-2026-01-03.sqlite");
const restored = new DatabaseSync(join(copies, files.at(-1)), {
  readOnly: true,
});
assert.equal(restored.prepare("SELECT value FROM sample").get().value, "test");
restored.close();
console.log("Submission limits, snapshot retention and data recovery passed");
