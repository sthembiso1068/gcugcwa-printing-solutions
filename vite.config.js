import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { checkPassword, getContent, saveContent } from "./server/store.js";

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function shopApi() {
  return {
    name: "shop-api",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      process.env.DASHBOARD_PASSWORD ||= env.DASHBOARD_PASSWORD || "";
      process.env.GITHUB_CONTENT_TOKEN ||= env.GITHUB_CONTENT_TOKEN || "";
      server.middlewares.use("/api/content", async (req, res) => {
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
            send(res, 200, await saveContent(await readJson(req)));
            return;
          }
          send(res, 405, { error: "Not allowed." });
        } catch (error) {
          send(res, 400, { error: error.message || "Could not save." });
        }
      });
    },
  };
}

export default function defineConfig() {
  return {
    plugins: [react(), shopApi()],
    server: {
      port: 5173,
      host: "127.0.0.1",
      watch: {
        ignored: ["**/*.pdf", "**/*.mp4", "**/WhatsApp*", "**/node_modules/**", "**/data/site.json"],
      },
    },
  };
}
