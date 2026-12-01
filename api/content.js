import { checkPassword, getContent, saveContent } from "../server/store.js";

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body) return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  return JSON.parse(raw);
}

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      send(res, 200, await getContent());
      return;
    }
    const key = req.headers["x-dashboard-key"];
    if (!checkPassword(key)) {
      send(res, 401, { error: "That desk key is not right." });
      return;
    }
    if (req.method === "POST") {
      send(res, 200, { ok: true });
      return;
    }
    if (req.method === "PUT") {
      const saved = await saveContent(await readJson(req));
      send(res, 200, saved);
      return;
    }
    send(res, 405, { error: "Not allowed." });
  } catch (error) {
    send(res, 400, { error: error.message || "Could not save." });
  }
}
