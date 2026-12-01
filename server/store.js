import { createHash, timingSafeEqual } from "node:crypto";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const fallback = require("../data/site.json");

const FILE = path.join(process.cwd(), "data", "site.json");
const REPO = process.env.GITHUB_REPO || "sthembiso1068/gcugcwa-printing-solutions";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const CONTENT_PATH = "data/site.json";

function githubHeaders() {
  return {
    Authorization: `Bearer ${process.env.GITHUB_CONTENT_TOKEN}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "gcugcwa-desk",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

export function checkPassword(key) {
  const expected = process.env.DASHBOARD_PASSWORD || "";
  if (!expected || !key) return false;
  const a = createHash("sha256").update(String(key)).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

function readLocal() {
  return JSON.parse(readFileSync(FILE, "utf8"));
}

export function validateContent(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("The shop file is not valid.");
  }
  for (const key of ["shop", "services", "priceGroups", "gallery", "courses"]) {
    if (input[key] == null) throw new Error(`Missing ${key}.`);
  }
  if (!input.shop.phone || !input.shop.name) {
    throw new Error("The shop needs a name and a phone number.");
  }
  const text = JSON.stringify(input);
  if (text.length > 500_000) throw new Error("That update is too large.");
  const clean = JSON.parse(text);
  if (Array.isArray(clean.gallery)) {
    clean.gallery = clean.gallery
      .filter((item) => item && typeof item.src === "string" && item.src.startsWith("/work/"))
      .map((item) => ({
        src: item.src,
        title: String(item.title || "").slice(0, 160),
        cat: String(item.cat || "").slice(0, 80),
        caption: String(item.caption || "").slice(0, 400),
        hidden: Boolean(item.hidden),
      }));
  }
  return clean;
}

async function githubMeta() {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${CONTENT_PATH}?ref=${BRANCH}`, {
    headers: githubHeaders(),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not open the live shop file.");
  const data = await res.json();
  const json = JSON.parse(Buffer.from(String(data.content || "").replace(/\n/g, ""), "base64").toString("utf8"));
  return { json, sha: data.sha };
}

export async function getContent() {
  if (process.env.GITHUB_CONTENT_TOKEN) {
    try {
      const live = await githubMeta();
      if (live?.json?.shop) return live.json;
    } catch {
      /* fall through to the copy shipped with the site */
    }
  }
  try {
    return readLocal();
  } catch {
    return fallback;
  }
}

export async function saveContent(input) {
  const clean = validateContent(input);
  const body = `${JSON.stringify(clean, null, 2)}\n`;
  if (process.env.GITHUB_CONTENT_TOKEN) {
    const current = await githubMeta();
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${CONTENT_PATH}`, {
      method: "PUT",
      headers: { ...githubHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Update the shop desk",
        content: Buffer.from(body).toString("base64"),
        sha: current?.sha,
        branch: BRANCH,
      }),
    });
    if (!res.ok) {
      const detail = await res.json().catch(() => ({}));
      throw new Error(detail.message || "The live site did not save.");
    }
    return clean;
  }
  if (process.env.VERCEL) {
    throw new Error("Saving on the live site is not switched on yet.");
  }
  writeFileSync(FILE, body);
  return clean;
}
