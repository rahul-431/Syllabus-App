const STORAGE_KEY = "bootcamp_ai_tutor_session";
const MAX_MESSAGES = 40;

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
}

function isValidMessage(value: unknown): value is TutorMessage {
  if (!value || typeof value !== "object") return false;
  const msg = value as TutorMessage;
  return (
    (msg.role === "user" || msg.role === "assistant") &&
    typeof msg.content === "string" &&
    msg.content.trim() !== ""
  );
}

function parseMessages(raw: string): TutorMessage[] | null {
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length === 0) return null;
  if (!parsed.every(isValidMessage)) return null;
  return parsed;
}

export function loadTutorMessages(fallback: TutorMessage[]): TutorMessage[] {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return fallback;
    return parseMessages(saved) ?? fallback;
  } catch (e) {
    console.error("Failed to load AI tutor session:", e);
    return fallback;
  }
}

export function saveTutorMessages(messages: TutorMessage[]): void {
  try {
    if (messages.length <= 1) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }
    const capped =
      messages.length > MAX_MESSAGES ? messages.slice(-MAX_MESSAGES) : messages;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(capped));
  } catch (e) {
    console.error("Failed to save AI tutor session:", e);
  }
}

export function clearTutorSession(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("Failed to clear AI tutor session:", e);
  }
}
