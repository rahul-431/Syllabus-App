import express from "express";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { getHealthStatus, handleChat, type ChatMessage } from "./lib/geminiChat.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
const httpServer = http.createServer(app);
const PORT = Number(process.env.PORT) || 5173;

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json(getHealthStatus());
});

app.post("/api/chat", async (req: express.Request, res: express.Response) => {
  const { messages } = req.body as { messages?: ChatMessage[] };
  const result = await handleChat(messages ?? []);
  res.status(result.status).json(result.body);
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found." });
});

async function setupVite() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const vite = await createViteServer({
      configFile: path.resolve(__dirname, "vite.config.ts"),
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: "spa",
    });
    app.use((req, res, next) => {
      if (req.path.startsWith("/api")) {
        next();
        return;
      }
      vite.middlewares(req, res, next);
    });
    return;
  }
  const distPath = path.resolve(__dirname, "dist");
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) {
      next();
      return;
    }
    res.sendFile(path.join(distPath, "index.html"));
  });
}

let isListening = false;

async function start() {
  if (isListening) return;

  await setupVite();

  httpServer.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Run: npm run dev:stop`);
      process.exit(1);
    }
    console.error("Server failed to start:", err);
    process.exit(1);
  });

  httpServer.listen(PORT, "0.0.0.0", () => {
    isListening = true;
    const health = getHealthStatus();
    console.log(`Server running on http://localhost:${PORT}`);
    if (health.hasApiKey) {
      console.log(`Gemini API key loaded (model: ${health.model})`);
    } else {
      console.warn(
        "Warning: GEMINI_API_KEY is not set. Add it to .env and restart the dev server."
      );
    }
  });
}

start().catch((err) => {
  console.error("Server initialization failed:", err);
  process.exit(1);
});
