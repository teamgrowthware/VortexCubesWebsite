import { backup, DatabaseSync } from "node:sqlite";
import { mkdir, readdir, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export async function snapshot(
  db: DatabaseSync,
  directory: string,
  now = new Date(),
) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const file = "site-" + now.toISOString().slice(0, 10) + ".sqlite";
  const files = await readdir(directory);
  if (files.includes(file)) return;
  const temp = path.join(directory, "." + randomUUID() + ".tmp");
  try {
    await backup(db, temp);
    const copy = new DatabaseSync(temp);
    try {
      copy.exec("PRAGMA journal_mode=DELETE");
      if (copy.prepare("PRAGMA quick_check").get()?.quick_check !== "ok")
        throw Error("SQLite snapshot failed integrity check");
    } finally {
      copy.close();
    }
    await rename(temp, path.join(directory, file));
  } catch (error) {
    await unlink(temp).catch(() => {});
    throw error;
  }
  // Retain 14 successful daily snapshots even if the host was offline.
  const older = files
    .filter(
      (name) => /^site-\d{4}-\d{2}-\d{2}\.sqlite$/.test(name) && name < file,
    )
    .sort()
    .reverse();
  for (const name of older.slice(13)) await unlink(path.join(directory, name));
}

export function scheduleSnapshots(db: DatabaseSync, dataDir: string) {
  const dir = process.env.SQLITE_BACKUP_DIR || path.join(dataDir, "backups");
  let running = false;
  async function tick() {
    if (running) return;
    running = true;
    try {
      await snapshot(db, dir);
    } catch {
      console.error(
        "SQLite backup failed. Check backup directory and disk space.",
      );
    } finally {
      running = false;
    }
  }
  void tick();
  setInterval(tick, 3600000).unref();
}
