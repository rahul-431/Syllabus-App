import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Send,
  Sparkles,
  AlertCircle,
  Copy,
  Check,
  Terminal,
  GraduationCap,
  Bot,
  User,
  RotateCw,
  ArrowDown,
  Trash2,
  LayoutGrid,
  Code2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { parseApiResponse } from "../lib/api";
import {
  loadTutorMessages,
  saveTutorMessages,
  clearTutorSession,
} from "../lib/tutorSession";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content: `### Welcome to the Frontend with AI Bootcamp! 🚀

I am your **Curriculum Design & Senior Engineering Tutor**. I can help you with:
- Explaining core concepts (HTML, CSS, JS, React, TypeScript, Next.js).
- Reviewing your code playground programs and identifying bugs.
- Demonstrating optimal Prompt Engineering for Cursor, Gemini, or Claude.
- Helping you optimize your Resume or Portfolio projects.

Ask me any technical question or select one of the quick start guides below!`,
};

const QUICK_PROMPTS = [
  {
    label: "Explain CSS Grid auto-fit",
    prompt:
      "Can you explain the difference between CSS Grid 'auto-fit' and 'auto-fill' with an elegant Tailwind CSS grid example?",
    icon: LayoutGrid,
  },
  {
    label: "What is a Closure?",
    prompt:
      "Explain closures in JavaScript simply. Provide a practical real-world example of how developers use them for state encapsulation.",
    icon: Code2,
  },
  {
    label: "Verify React dependency array",
    prompt:
      "I am having infinite re-render loops with my useEffect hook. How do I correctly configure the dependency array when reading and updating state?",
    icon: RefreshCw,
  },
  {
    label: "Draft a Zod registration schema",
    prompt:
      "Write a strict type-safe Zod schema and typescript type definitions validating an online user registration form (username, age, password confirmation).",
    icon: ShieldCheck,
  },
];

const SCROLL_THRESHOLD = 80;

function formatInlineMarkdown(text: string): React.ReactNode[] | string {
  if (!text) return "";

  const boldParts = text.split(/(\*\*[^*]+\*\*)/g);

  return boldParts.map((bPart, bIdx) => {
    if (bPart.startsWith("**") && bPart.endsWith("**")) {
      const innerBold = bPart.slice(2, -2);
      return (
        <strong key={`b-${bIdx}`} className="font-extrabold text-zinc-950 dark:text-white">
          {formatCodeOnly(innerBold)}
        </strong>
      );
    }
    return formatCodeOnly(bPart);
  });
}

function formatCodeOnly(text: string) {
  const codeParts = text.split(/(`[^`]+`)/g);
  return codeParts.map((cPart, cIdx) => {
    if (cPart.startsWith("`") && cPart.endsWith("`")) {
      const code = cPart.slice(1, -1);
      return (
        <code
          key={`c-${cIdx}`}
          className="px-1.5 py-0.5 mx-0.5 font-mono text-xs font-bold bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400 rounded-md shadow-2xs"
        >
          {code}
        </code>
      );
    }
    return cPart;
  });
}

function renderMessageContent(content: string, isUser: boolean = false) {
  if (!content) return null;

  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith("```") && part.endsWith("```")) {
      const match = part.match(/```(\w*)\n([\s\S]*?)```/);
      const language = match ? match[1] || "code" : "code";
      const code = match ? match[2].trim() : part.slice(3, -3).trim();

      return (
        <div
          key={index}
          className="my-3 border border-zinc-200 dark:border-zinc-800/80 rounded-xl overflow-hidden bg-zinc-950 font-mono shadow-md text-sm leading-relaxed"
        >
          <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800/60 text-xs text-zinc-400 font-bold uppercase tracking-wider">
            <span>{language}</span>
            <button
              onClick={() => navigator.clipboard.writeText(code)}
              className="text-zinc-400 hover:text-white transition flex items-center gap-1 cursor-pointer min-h-[44px] sm:min-h-0 px-1"
            >
              <Copy size={10} />
              Copy
            </button>
          </div>
          <pre className="p-4 overflow-x-auto scrollbar-thin text-zinc-200 font-medium">
            <code>{code}</code>
          </pre>
        </div>
      );
    }

    const lines = part.split("\n");
    return (
      <div key={index} className="space-y-2">
        {lines.map((line, lIdx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={lIdx} className="h-2" />;

          if (trimmed.startsWith("### ")) {
            return (
              <h4
                key={lIdx}
                className={`text-sm font-bold mt-3 mb-1 flex items-center gap-1.5 ${isUser ? "text-white" : "text-indigo-600 dark:text-indigo-400"}`}
              >
                {!isUser && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                {formatInlineMarkdown(trimmed.slice(4))}
              </h4>
            );
          }
          if (trimmed.startsWith("## ")) {
            return (
              <h3
                key={lIdx}
                className={`text-base font-bold mt-4 mb-2 ${isUser ? "text-white" : "text-indigo-700 dark:text-indigo-300"}`}
              >
                {formatInlineMarkdown(trimmed.slice(3))}
              </h3>
            );
          }
          if (trimmed.startsWith("# ")) {
            return (
              <h2
                key={lIdx}
                className={`text-lg font-bold mt-4 mb-2 ${isUser ? "text-white" : "text-zinc-900 dark:text-white"}`}
              >
                {formatInlineMarkdown(trimmed.slice(2))}
              </h2>
            );
          }

          const listMatch = trimmed.match(/^[-*]\s+(.*)/);
          if (listMatch) {
            return (
              <div
                key={lIdx}
                className={`flex items-start gap-2 pl-3 py-0.5 text-sm font-medium ${isUser ? "text-white/95" : "text-zinc-700 dark:text-zinc-300"}`}
              >
                <span className={`font-bold mt-1 ${isUser ? "text-white/80" : "text-indigo-500"}`}>•</span>
                <span className="flex-1">{formatInlineMarkdown(listMatch[1])}</span>
              </div>
            );
          }

          const numberedMatch = trimmed.match(/^(\d+\.)\s+(.*)/);
          if (numberedMatch) {
            return (
              <div
                key={lIdx}
                className={`flex items-start gap-2 pl-3 py-0.5 text-sm font-medium ${isUser ? "text-white/95" : "text-zinc-700 dark:text-zinc-300"}`}
              >
                <span
                  className={`font-bold font-mono text-sm mt-0.5 ${isUser ? "text-white/80" : "text-indigo-500"}`}
                >
                  {numberedMatch[1]}
                </span>
                <span className="flex-1">{formatInlineMarkdown(numberedMatch[2])}</span>
              </div>
            );
          }

          return (
            <p
              key={lIdx}
              className={`text-sm leading-relaxed font-medium ${isUser ? "text-white" : "text-zinc-700 dark:text-zinc-300"}`}
            >
              {formatInlineMarkdown(line)}
            </p>
          );
        })}
      </div>
    );
  });
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>(() =>
    loadTutorMessages([WELCOME_MESSAGE])
  );
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showJumpFab, setShowJumpFab] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isNearBottomRef = useRef(true);

  const checkIfNearBottom = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return true;
    const distance = container.scrollHeight - container.scrollTop - container.clientHeight;
    return distance < SCROLL_THRESHOLD;
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior });
    isNearBottomRef.current = true;
    setShowJumpFab(false);
  }, []);

  const handleScroll = useCallback(() => {
    const nearBottom = checkIfNearBottom();
    isNearBottomRef.current = nearBottom;
    setShowJumpFab(!nearBottom);
  }, [checkIfNearBottom]);

  useEffect(() => {
    saveTutorMessages(messages);
  }, [messages]);

  useEffect(() => {
    if (isNearBottomRef.current) {
      scrollToBottom(messages.length <= 2 ? "instant" : "smooth");
    } else {
      setShowJumpFab(true);
    }
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 128)}px`;
  }, [inputValue]);

  const fetchReply = async (apiMessages: Message[]) => {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: apiMessages }),
    });

    const data = await parseApiResponse(response);

    if (!response.ok) {
      throw new Error(data.error || data.details || "Failed to receive a response from the AI Tutor.");
    }
    if (data.error) {
      throw new Error(data.error);
    }
    if (!data.reply) {
      throw new Error("The AI Tutor returned an empty reply.");
    }

    return data.reply as string;
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputValue.trim();
    if (!query || isLoading) return;

    if (!textToSend) setInputValue("");
    setError(null);

    const userMessage: Message = { role: "user", content: query };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);
    isNearBottomRef.current = true;

    const apiMessages = [...messages.slice(1), userMessage];

    try {
      const reply = await fetchReply(apiMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : "An unexpected network error occurred.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = async () => {
    if (isLoading) return;
    setError(null);
    setIsLoading(true);
    isNearBottomRef.current = true;

    const apiMessages = messages.slice(1);

    try {
      const reply = await fetchReply(apiMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : "An unexpected network error occurred.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    clearTutorSession();
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setInputValue("");
    isNearBottomRef.current = true;
    scrollToBottom("instant");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div
      className="flex flex-col min-h-0 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 h-[clamp(650px,calc(100dvh-12rem),1200px)] shadow-sm"
      id="ai-tutor-chat"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 rounded-lg shrink-0">
            <GraduationCap size={18} />
          </div>
          <div className="min-w-0">
            <h4 className="text-base font-bold text-zinc-900 dark:text-white truncate">Live AI Bootcamp Tutor</h4>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-mono">POWERED BY GEMINI</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {messages.length > 1 && (
            <button
              onClick={handleClearChat}
              className="p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1.5 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition cursor-pointer"
              title="Clear chat"
              aria-label="Clear chat"
            >
              <Trash2 size={16} />
            </button>
          )}
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-xs font-bold text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-100 dark:border-emerald-900/30">
            <Sparkles size={10} />
            ONLINE
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="relative flex-1 min-h-0">
        <div
          ref={messagesContainerRef}
          onScroll={handleScroll}
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
          className="absolute inset-0 overflow-y-auto scrollbar-thin p-4 sm:p-6 space-y-5 bg-zinc-50/50 dark:bg-zinc-950/20 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.06),transparent_60%)]"
        >
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                className={`flex gap-2.5 sm:gap-3 max-w-full sm:max-w-[85%] lg:max-w-[78%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    m.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400"
                  }`}
                >
                  {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
                </div>

                <div className={`flex flex-col min-w-0 ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <span className="text-sm text-zinc-400 font-medium mb-1 px-1">
                    {m.role === "user" ? "You" : "AI Bootcamp Tutor"}
                  </span>
                  <div
                    className={`p-3 sm:p-4 rounded-2xl text-sm leading-relaxed relative w-full ${
                      m.role === "user"
                        ? "bg-linear-to-br from-indigo-600 to-violet-600 text-white rounded-br-md shadow-md shadow-indigo-600/20"
                        : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-bl-md shadow-xs border-l-[3px] border-l-indigo-500 dark:border-l-indigo-400"
                    }`}
                  >
                    <div className="max-w-none space-y-2 font-sans pr-6">
                      {renderMessageContent(m.content, m.role === "user")}
                    </div>

                    {m.role === "assistant" && (
                      <button
                        onClick={() => copyToClipboard(m.content, idx)}
                        className="absolute bottom-2 right-2 p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1.5 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 rounded-lg transition cursor-pointer"
                        title="Copy response"
                        aria-label="Copy response"
                      >
                        {copiedIndex === idx ? (
                          <Check size={14} className="text-emerald-500" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="flex gap-2.5 sm:gap-3 mr-auto max-w-full sm:max-w-[85%]"
            >
              <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400">
                <Bot size={14} />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm text-zinc-400 font-medium mb-1 px-1">AI Bootcamp Tutor</span>
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 border-l-[3px] border-l-indigo-500 p-4 rounded-2xl rounded-bl-md shadow-xs flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce" />
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium ml-1">Thinking...</span>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/30 flex flex-wrap items-center gap-2 text-xs">
              <AlertCircle size={14} className="shrink-0" />
              <span className="flex-1 min-w-0">{error}</span>
              <button
                onClick={handleRetry}
                disabled={isLoading}
                className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 rounded-lg font-semibold transition cursor-pointer disabled:opacity-50 shrink-0"
              >
                <RotateCw size={12} />
                Retry
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <AnimatePresence>
          {showJumpFab && (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.15 }}
              onClick={() => scrollToBottom()}
              className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-1.5 px-3 py-2 min-h-[44px] bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 text-sm font-semibold rounded-full shadow-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 transition cursor-pointer z-10"
              aria-label="Jump to latest messages"
            >
              <ArrowDown size={14} />
              Latest
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Suggested Prompts on Load */}
      {messages.length === 1 && (
        <div className="px-4 sm:px-6 py-3 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 shrink-0">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Terminal size={10} />
            Suggested Technical Inquiries
          </p>
          <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1 -mx-1 px-1">
            {QUICK_PROMPTS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSend(p.prompt)}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-3 py-2 min-h-[44px] bg-white dark:bg-zinc-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium transition cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
                >
                  <Icon size={14} className="text-indigo-500 shrink-0" />
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Composer */}
      <div className="p-3 sm:p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-end gap-2 shrink-0">
        <textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about CSS Grid, Closures, React hooks… (Enter to send)"
          disabled={isLoading}
          rows={1}
          className="flex-1 px-4 py-2.5 text-base border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-900 dark:text-white resize-none max-h-32 overflow-y-auto scrollbar-thin leading-relaxed"
          id="chat-input-field"
          aria-label="Message input"
        />
        <button
          onClick={() => handleSend()}
          disabled={isLoading || !inputValue.trim()}
          className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition disabled:opacity-50 cursor-pointer shrink-0"
          aria-label="Send message"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
