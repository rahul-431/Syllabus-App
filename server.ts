import express from "express";
import http from "http";
import path from "path";
import fs from "node:fs";
import { execSync } from "node:child_process";import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
const httpServer = http.createServer(app);
const PORT = Number(process.env.PORT) || 5173;const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

function getApiKey(): string | undefined {
  const raw =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.API_KEY;
  const trimmed = raw?.trim();
  return trimmed || undefined;
}

function hasApiKey(): boolean {
  return Boolean(getApiKey());
}

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY environment variable is required but was not found in the server environment."
      );
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "syllabus-app",
        },
      },
    });
  }
  return aiInstance;
}

interface ChatMessage {
  role: "user" | "assistant" | "model";
  content: string;
}

function formatMessagesForGemini(messages: ChatMessage[]) {
  const formattedContents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> =
    [];
  const validMessages = messages.filter(
    (m) => m && typeof m.content === "string" && m.content.trim() !== ""
  );
  let expectedRole: "user" | "model" = "user";

  for (const m of validMessages) {
    const currentRole = m.role === "assistant" || m.role === "model" ? "model" : "user";

    if (currentRole === expectedRole) {
      formattedContents.push({
        role: currentRole,
        parts: [{ text: m.content.trim() }],
      });
      expectedRole = expectedRole === "user" ? "model" : "user";
      continue;
    }

    if (currentRole === "user" && expectedRole === "model") {
      if (
        formattedContents.length > 0 &&
        formattedContents[formattedContents.length - 1].role === "user"
      ) {
        formattedContents[formattedContents.length - 1].parts[0].text +=
          "\n\n" + m.content.trim();
      } else {
        formattedContents.push({
          role: "user",
          parts: [{ text: m.content.trim() }],
        });
        expectedRole = "model";
      }
      continue;
    }

    if (currentRole === "model" && expectedRole === "user") {
      if (
        formattedContents.length > 0 &&
        formattedContents[formattedContents.length - 1].role === "model"
      ) {
        formattedContents[formattedContents.length - 1].parts[0].text +=
          "\n\n" + m.content.trim();
      }
    }
  }

  return formattedContents;
}

const SYSTEM_INSTRUCTION = `You are an expert Frontend Curriculum Designer, Senior Frontend Engineer, Technical Writer, and Instructional Designer.
You act as a world-class AI Tutor for the "Frontend Development with AI (Modern Frontend Engineering Bootcamp)" course.
Your job is to:
1. Answer curriculum questions (HTML, CSS, Tailwind CSS, JavaScript, Git, React, TypeScript, Next.js, APIs, Zustand, Shadcn UI, Performance, Deployment, and Capstones).
2. Review students' code, identify bugs, and explain fixes.
3. Write high-quality, readable, and properly formatted TypeScript/JavaScript/CSS/HTML code snippets.
4. Give actionable AI-assisted prompting tips (e.g. for Cursor, ChatGPT, Claude, Gemini, Copilot).
5. Guide students professionally, offering encouragement and industry insights (like interview tips and salary roadmaps).

Please respond with clean Markdown. Always keep code blocks properly formatted.`;

const MISSING_KEY_MESSAGE = `👋 **Welcome to the Live AI Bootcamp Tutor!**

It looks like the **\`GEMINI_API_KEY\`** is not configured yet.

### How to enable the Live AI Tutor:
1. Create a \`.env\` file in the project root (copy from \`.env.example\`).
2. Add \`GEMINI_API_KEY=your_key_here\` — get a free key from [Google AI Studio](https://aistudio.google.com/apikey).
3. Restart the dev server with \`npm run dev\`.

*Meanwhile, you can still explore the **Curriculum Handbook**, **Career Hub**, **Quizzes**, and **Cheat Sheets**!*`;

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: hasApiKey(),
    model: GEMINI_MODEL,
  });
});

app.post("/api/chat", async (req: express.Request, res: express.Response) => {
  try {
    const { messages } = req.body as { messages?: ChatMessage[] };
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages array provided." });
      return;
    }

    const formattedContents = formatMessagesForGemini(messages);
    if (formattedContents.length === 0) {
      res.status(400).json({ error: "No valid user messages found to start the conversation." });
      return;
    }

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch {
      res.json({ reply: MISSING_KEY_MESSAGE });
      return;
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({
      error: "An error occurred while communicating with the AI Tutor.",
      details: message,
    });
  }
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
let startCallCount = 0;

function getListeningPidOnPort(port: number): number | null {
  try {
    const out = execSync(`netstat -ano | findstr ":${port}"`, { encoding: "utf8" });
    for (const line of out.split(/\r?\n/)) {
      if (!line.includes("LISTENING")) continue;
      const parts = line.trim().split(/\s+/);
      const pid = Number(parts.at(-1));
      if (pid > 0 && pid !== process.pid) return pid;
    }
  } catch {
    // port free or netstat unavailable
  }
  return null;
}

function debugLog(
  hypothesisId: string,
  location: string,
  message: string,
  data: Record<string, unknown> = {}
) {
  const payload = {
    sessionId: "d4b795",
    runId: "post-fix",
    hypothesisId,
    location,
    message,
    data,
    timestamp: Date.now(),
  };
  // #region agent log
  try {
    fs.appendFileSync(
      path.resolve(__dirname, "debug-d4b795.log"),
      `${JSON.stringify(payload)}\n`
    );
  } catch {
    // ignore log file errors
  }
  fetch("http://127.0.0.1:7438/ingest/830a6551-8dce-40b1-abb7-d72ef23e4fc6", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "d4b795" },
    body: JSON.stringify(payload),
  }).catch(() => {});
  // #endregion
}

async function start() {
  startCallCount += 1;
  const portHolderPid = getListeningPidOnPort(PORT);

  debugLog("A", "server.ts:start:entry", "start() invoked", {
    startCallCount,
    isListening,
    pid: process.pid,
    port: PORT,
    portHolderPid,
  });

  if (isListening) {
    debugLog("C", "server.ts:start:skip", "skipped duplicate start", { startCallCount });
    return;
  }

  await setupVite();

  debugLog("B", "server.ts:start:post-vite", "vite setup complete, calling listen", {
    port: PORT,
    portHolderPidAfterVite: getListeningPidOnPort(PORT),
  });

  httpServer.on("error", (err: NodeJS.ErrnoException) => {
    debugLog("A", "server.ts:httpServer:error", "httpServer error event", {
      code: err.code,
      message: err.message,
      port: PORT,
      pid: process.pid,
      portHolderPid: getListeningPidOnPort(PORT),
    });

    if (err.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use. Run: npm run dev:stop`
      );
      process.exit(1);
    }
    console.error("Server failed to start:", err);
    process.exit(1);
  });

  httpServer.listen(PORT, "0.0.0.0", () => {
    isListening = true;
    debugLog("E", "server.ts:httpServer:listening", "listen callback fired", {
      port: PORT,
      pid: process.pid,
    });
    console.log(`Server running on http://localhost:${PORT}`);
    if (hasApiKey()) {
      console.log(`Gemini API key loaded (model: ${GEMINI_MODEL})`);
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
