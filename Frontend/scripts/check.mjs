import { createServer } from "node:http";
import "./prepare.mjs";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const mock = createServer((req, res) => {
  let raw = "";
  req.on("data", (part) => (raw += part));
  req.on("end", () => {
    const input = JSON.parse(raw);
    res.end(
      JSON.stringify({
        choices: [
          { message: { content: input.messages.at(-1).content + " received" } },
        ],
      }),
    );
  });
});
await new Promise((resolve) => mock.listen(0, "127.0.0.1", resolve));
const root = "http://127.0.0.1:3674";
const env = {
  ...process.env,
  HOSTNAME: "127.0.0.1",
  PORT: "3674",
  ADMIN_TOKEN: randomBytes(32).toString("hex"),
  DATA_DIR: mkdtempSync(resolve(".next/check-")),
  RESEND_API_KEY: "",
  SMTP_HOST: "",
  CHAT_ENDPOINT: "http://127.0.0.1:" + mock.address().port,
  CHAT_API_KEY: "",
  CHAT_MODEL: "test",
  NEXT_TELEMETRY_DISABLED: "1",
};
const start = () =>
  spawn(process.execPath, [".next/standalone/server.js"], {
    env,
    stdio: "inherit",
  });
let proc = start(),
  browser;
const wait = async () => {
  for (let n = 0; n < 60; n++) {
    if (proc.exitCode !== null) throw Error("Preview exited");
    try {
      if ((await fetch(root + "/robots.txt")).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw Error("Preview timeout");
};
const send = async (path, data, code = 200, auth = false) => {
  const r = await fetch(root + "/api/" + path, {
    method: data ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(auth ? { Authorization: "Bearer " + env.ADMIN_TOKEN } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
  assert.equal(r.status, code, path + " status");
  return r.headers.get("content-type")?.includes("application/json") ? r.json() : null;
};
const admin = (body) => send("admin", body, 200, true);
try {
  await wait();
  await send("admin", null, 401);
  assert.equal(
    (await send("assistant", { question: "Hello" })).answer,
    "Hello received",
  );
  await send("assistant", { question: "" }, 400);
  await send("inquiries", {}, 400);
  const email = "check@example.invalid";
  const lead = await send("inquiries", {
    email,
    name: "Test User",
    projectType: "Web application",
    description: "This is a local test inquiry.",
    engagementModel: "Project",
    budgetRange: "Flexible",
  });
  await send("newsletter", { email, consent: false }, 400);
  await Promise.all(
    [1, 2].map(() => send("newsletter", { email, consent: true })),
  );
  let data = await admin({
    action: "lead",
    id: lead.referenceId,
    status: "Won",
  });
  assert.equal(data.leads[0].delivery, "Unconfigured");
  const article = {
    ...data.posts[0].article,
    slug: "temporary-article",
    title: "Browser Test Article",
  };
  await admin({ action: "post", published: true, article });
  assert.ok(
    (await (await fetch(root + "/insights/temporary-article")).text()).includes(
      article.title,
    ),
  );
  await admin({ action: "post", published: false, article });
  assert.ok(
    !(await (await fetch(root + "/insights")).text()).includes(article.title),
  );
  proc.kill();
  await new Promise((r) => proc.once("exit", r));
  Object.assign(env, {
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: "1",
    SMTP_USER: "local",
    SMTP_PASS: "test",
  });
  proc = start();
  await wait();
  data = await admin();
  assert.equal(data.leads[0].status, "Won");
  assert.equal(data.subscribers.length, 1);
  console.log(
    "Storage, restart, duplicate consent, authorization and publishing checks passed",
  );
  const sitemap = await (await fetch(root + "/sitemap.xml")).text();
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  assert.ok(routes.length >= 30);
  assert.equal(routes.filter(p => p.startsWith("/industries/")).length, 12);
  assert.equal(routes.filter(p => p.startsWith("/partnerships/")).length, 6);
  const links = new Set();
  const artworkPages = new Map();
  for (const path of routes) {
    const r = await fetch(root + path);
    assert.equal(r.status, 200, path);
    const html = await r.text();
    if (path.startsWith("/industries/") || path.startsWith("/partnerships/")) {
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert.ok(canonical && new URL(canonical).pathname === path, path);
      assert.ok(html.includes('"@type":"Service"') && html.includes('"@type":"BreadcrumbList"'), path);
    }
    if (path === "/partnerships" || path.startsWith("/partnerships/")) {
      assert.equal((html.match(/hreflang="/gi) ?? []).length, 7, path);
    }
    const scene = html.match(/data-scene="([^"]+)"/)?.[1];
    if (path === "/services" || path.startsWith("/services/")) {
      assert.ok(scene, `Missing service artwork on ${path}`);
    }
    if (scene) {
      assert.ok(
        !artworkPages.has(scene),
        `${path} and ${artworkPages.get(scene)} share the same artwork (${scene})`,
      );
      artworkPages.set(scene, path);
    }
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g))
      if (!m[1].startsWith("/_next")) links.add(m[1]);
  }
  for (const path of links)
    if (!routes.includes(path))
      assert.equal((await fetch(root + path)).status, 200, path);
  console.log(routes.length, "routes passed");
  browser = await chromium.launch();
  const errors = [];
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: width === 390 ? "no-preference" : "reduce",
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await page.goto(root);
    await page.waitForTimeout(1100);
    await page.screenshot({ path: ".next/home-" + width + ".png" });
    if (width === 390) {
      await page.getByLabel("Open menu").click();
      await page.keyboard.press("Escape");
      await page.getByLabel("Open menu").waitFor();
      await page.getByLabel("Open assistant").click();
      await page.getByText("Pricing", { exact: true }).first().click();
      await page.getByText(/Pricing depends/).waitFor();
    }
    for (const route of [
      "/",
      "/services",
      "/work",
      "/contact",
      "/book-consultation",
      "/insights",
      "/admin",
    ]) {
      if (route !== "/") await page.goto(root + route);
      await page.evaluate(() => document.fonts.ready);
      if (width === 390 && route === "/contact") {
        await page.locator("#vc-name").fill("Mobile Visitor");
        await page.locator("#vc-email").fill(email);
        for (const field of ["type", "budget", "model"])
          await page.locator("#vc-" + field).selectOption({ index: 1 });
        await page
          .locator("#vc-desc")
          .fill("Testing a project inquiry in the preview");
        await page.locator("form:has(#vc-email) button[type=submit]").click();
        await page.getByText(/Reference ID: VC-/).waitFor();
      }
      if (width === 390 && route === "/book-consultation") {
        await page.locator("#c-name").fill("Booking Visitor");
        await page.locator("#c-email").fill(email);
        await page.locator("#c-date").fill("2035-01-15");
        await page.locator("form:has(#c-email) button[type=submit]").click();
        const link = await page
          .getByText("Hold in Google Calendar")
          .getAttribute("href");
        assert.equal(
          new URL(link).searchParams.get("dates"),
          "20350115T140000/20350115T143000",
        );
      }
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + " overflow " + width,
      );
    }
    await page.locator("input[type=password]").fill(env.ADMIN_TOKEN);
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.getByText("Test User", { exact: false }).first().waitFor();
    await page.close();
  }
  assert.equal(
    (await admin()).leads.filter((l) => l.delivery === "Failed").length,
    2,
  );
  const portfolio = await browser.newPage({ reducedMotion: "reduce" });
  await portfolio.goto(root + "/work");
  const comparison = portfolio.getByRole("slider", {name: "Before and after comparison"});
  await comparison.press("Home");
  assert.equal(await comparison.inputValue(), "0");
  await comparison.press("End");
  assert.equal(await comparison.inputValue(), "100");
  await portfolio.getByRole("button", { name: "Reset", exact: true }).click();
  assert.equal(await comparison.inputValue(), "50");
  await portfolio.goto(root + "/work/cloudpages");
  const viewer = portfolio.getByRole("region", {name: "CloudPages project gallery"});
  await viewer.getByRole("button", {name: "Mobile"}).click();
  await viewer.getByRole("button", {name: "Next screenshot"}).click();
  await viewer.getByText("2 / 2", {exact: true}).first().waitFor();
  await viewer.getByRole("button", {name: "Enlarge"}).click();
  await portfolio.getByRole("dialog").waitFor();
  await portfolio.keyboard.press("Escape");
  await portfolio.getByRole("dialog").waitFor({state:"hidden"});
  await portfolio.close();
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  proc.kill();
  mock.close();
  await browser?.close();
}
