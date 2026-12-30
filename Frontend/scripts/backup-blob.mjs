import { get, list, put, del } from "@vercel/blob";
import { gzipSync, gunzipSync } from "node:zlib";
import assert from "node:assert/strict";

const source = process.env.BLOB_READ_WRITE_TOKEN;
const target = process.env.BACKUP_BLOB_READ_WRITE_TOKEN;
if (!source || !target || source === target)
  throw Error("Configure separate source and backup Blob stores.");
const prefix = "vortexcubes/snapshots/";
const day = new Date().toISOString().slice(0, 10);
async function* entries(prefix, token) {
  let cursor;
  do {
    const page = await list({ prefix, token, cursor });
    yield* page.blobs;
    cursor = page.cursor;
  } while (cursor);
}
async function read(pathname, token) {
  const result = await get(pathname, {
    token,
    access: "private",
    useCache: false,
  });
  if (!result?.stream) throw Error("Missing private object");
  return Buffer.from(await new Response(result.stream).arrayBuffer());
}
const records = [];
for (const folder of ["leads", "posts", "subscribers"]) {
  for await (const { pathname } of entries(
    "production/" + folder + "/",
    source,
  )) {
    if (!pathname.endsWith(".json")) continue;
    records.push({
      pathname,
      data: JSON.parse((await read(pathname, source)).toString()),
    });
  }
}
if (!records.length)
  throw Error("No production records found. Check source store.");
const archive = Buffer.from(JSON.stringify({ version: 1, day, records }));
const name = prefix + day + ".json.gz";
await put(name, gzipSync(archive), {
  token: target,
  access: "private",
  addRandomSuffix: false,
  allowOverwrite: true,
  contentType: "application/gzip",
});
if (!gunzipSync(await read(name, target)).equals(archive))
  throw Error("Snapshot verification failed");
const history = [];
for await (const { pathname } of entries(prefix, target)) {
  if (/^\d{4}-\d{2}-\d{2}\.json\.gz$/.test(pathname.slice(prefix.length)))
    history.push(pathname);
}
assert(history.includes(name));
for (const path of history.sort().reverse().slice(14))
  await del(path, { token: target });
console.log("Private snapshot verified.");
