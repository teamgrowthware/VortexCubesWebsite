import "./prepare.mjs";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
process.env.DATA_DIR = resolve(process.env.DATA_DIR || ".data");
process.env.HOSTNAME = process.env.SITE_HOST || "127.0.0.1";
await import("../.next/standalone/server.js");
