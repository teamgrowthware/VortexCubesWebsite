import { isIP } from "node:net";

const policies = {
  inquiries: { limit: 6, seconds: 600, bytes: 32768 },
  newsletter: { limit: 5, seconds: 600, bytes: 2048 },
  assistant: { limit: 12, seconds: 60, bytes: 4096 },
};
const windows = new Map<string, { count: number; end: number }>();
let sweep = 0;
function reject(status: number, error: string, retry?: number) {
  return Response.json(
    { error },
    { status, headers: retry ? { "Retry-After": String(retry) } : {} },
  );
}

// Only trust forwarding headers from a configured, sanitizing reverse proxy.
export async function submission(req: Request, kind: keyof typeof policies) {
  const { headers } = req;
  if (headers.get("sec-fetch-site") === "cross-site")
    return reject(403, "Please submit from this website.");
  if (
    headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return reject(415, "Expected JSON.");
  const { limit, seconds, bytes } = policies[kind];
  const now = Date.now();
  if (now >= sweep) {
    for (const [key, entry] of windows)
      if (entry.end <= now) windows.delete(key);
    sweep = now + 60000;
  }
  const forwarded =
    process.env.VERCEL || process.env.TRUST_PROXY === "true"
      ? headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      : undefined;
  const key = kind + ":" + (forwarded && isIP(forwarded) ? forwarded : "local");
  let entry = windows.get(key);
  if (!entry || entry.end <= now) {
    if (windows.size >= 10000)
      return reject(429, "Please try again later.", 60);
    entry = { count: 0, end: now + seconds * 1000 };
    windows.set(key, entry);
  }
  if (++entry.count > limit)
    return reject(
      429,
      "Too many requests. Please try again later.",
      Math.ceil((entry.end - now) / 1000),
    );

  const oversized = () => reject(413, "Request too large.");
  if (Number(headers.get("content-length")) > bytes) return oversized();
  const reader = req.body?.getReader();
  if (!reader) return reject(400, "Missing request body.");
  try {
    const chunks: Uint8Array[] = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > bytes) {
        await reader.cancel();
        return oversized();
      }
      chunks.push(value);
    }
    const data: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      ("website" in data && data.website !== "")
    )
      return reject(400, "Invalid submission.");
    return data as Record<string, unknown>;
  } catch {
    return reject(400, "Invalid JSON.");
  } finally {
    reader.releaseLock();
  }
}
