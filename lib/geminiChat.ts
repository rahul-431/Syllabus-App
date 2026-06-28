import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export interface ChatMessage {
  role: "user" | "assistant" | "model";
  content: string;
}

export type ChatResponseBody =
  | { reply: string }
  | { error: string; details?: string };

export type ChatResult = {
  status: number;
  body: ChatResponseBody;
};

export function getApiKey(): string | undefined {
  const raw =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.API_KEY;
  const trimmed = raw?.trim();
  return trimmed || undefined;
}

export function hasApiKey(): boolean {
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

export function formatMessagesForGemini(messages: ChatMessage[]) {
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
1. **Local dev:** Create a \`.env\` file (copy from \`.env.example\`) and add \`GEMINI_API_KEY=your_key_here\`.
2. **Vercel:** Add \`GEMINI_API_KEY\` in Project Settings → Environment Variables, then redeploy.
3. Get a free key from [Google AI Studio](https://aistudio.google.com/apikey).

*Meanwhile, you can still explore the **Curriculum Handbook**, **Career Hub**, **Quizzes**, and **Cheat Sheets**!*`;

export function getHealthStatus() {
  return {
    ok: true,
    hasApiKey: hasApiKey(),
    model: GEMINI_MODEL,
  };
}

export async function handleChat(messages: ChatMessage[]): Promise<ChatResult> {
  if (!messages || !Array.isArray(messages)) {
    return { status: 400, body: { error: "Invalid messages array provided." } };
  }

  const formattedContents = formatMessagesForGemini(messages);
  if (formattedContents.length === 0) {
    return {
      status: 400,
      body: { error: "No valid user messages found to start the conversation." },
    };
  }

  let ai: GoogleGenAI;
  try {
    ai = getGeminiClient();
  } catch {
    return { status: 200, body: { reply: MISSING_KEY_MESSAGE } };
  }

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm sorry, I couldn't generate a response.";
    return { status: 200, body: { reply } };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Gemini API Error:", error);
    return {
      status: 500,
      body: {
        error: "An error occurred while communicating with the AI Tutor.",
        details: message,
      },
    };
  }
}
