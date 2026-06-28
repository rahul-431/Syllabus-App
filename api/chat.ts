import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleChat, type ChatMessage } from "../lib/geminiChat.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body as { messages?: ChatMessage[] };
  const result = await handleChat(messages ?? []);

  return res.status(result.status).json(result.body);
}
