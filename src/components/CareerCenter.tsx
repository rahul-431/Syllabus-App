import React, { useState } from "react";
import {
  FileText,
  GitBranch,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Award,
  Sparkles,
  Clipboard,
  Check,
  Send,
  Loader,
  BookOpen,
  User,
  Activity,
  Briefcase,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { parseApiResponse } from "../lib/api";
import { careerGuides, technicalFlashcards } from "../data/careerData";

// Formatter helper to render clean formatting of inline markdown markers (** and `)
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
  }) as any;
}

function formatCodeOnly(text: string) {
  const codeParts = text.split(/(`[^`]+`)/g);
  return codeParts.map((cPart, cIdx) => {
    if (cPart.startsWith("`") && cPart.endsWith("`")) {
      const code = cPart.slice(1, -1);
      return (
        <code
          key={`c-${cIdx}`}
          className="px-1.5 py-0.5 mx-0.5 font-mono text-[10.5px] font-bold bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400 rounded-md shadow-2xs"
        >
          {code}
        </code>
      );
    }
    return cPart;
  });
}

// Custom parser to split feedback text into beautiful styled paragraphs, lists, and sections
function renderFeedbackMarkdown(content: string) {
  if (!content) return null;

  const lines = content.split("\n");
  return lines.map((line, lIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={lIdx} className="h-2" />;

    // Highlight matches
    if (trimmed.startsWith("### ")) {
      return (
        <h4 key={lIdx} className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-4 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
          {formatInlineMarkdown(trimmed.slice(4))}
        </h4>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={lIdx} className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-5 mb-3 border-b border-zinc-100 dark:border-zinc-800 pb-1">
          {formatInlineMarkdown(trimmed.slice(3))}
        </h3>
      );
    }
    if (trimmed.startsWith("# ")) {
      return (
        <h2 key={lIdx} className="text-base font-extrabold text-zinc-900 dark:text-white mt-6 mb-3">
          {formatInlineMarkdown(trimmed.slice(2))}
        </h2>
      );
    }

    // Lists
    const listMatch = trimmed.match(/^[-*]\s+(.*)/);
    if (listMatch) {
      return (
        <div key={lIdx} className="flex items-start gap-2 pl-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
          <span className="text-indigo-500 font-bold mt-1">•</span>
          <span className="flex-1">{formatInlineMarkdown(listMatch[1])}</span>
        </div>
      );
    }

    const numberedMatch = trimmed.match(/^(\d+\.)\s+(.*)/);
    if (numberedMatch) {
      return (
        <div key={lIdx} className="flex items-start gap-2 pl-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
          <span className="text-indigo-500 font-bold font-mono text-[11px] mt-0.5">{numberedMatch[1]}</span>
          <span className="flex-1">{formatInlineMarkdown(numberedMatch[2])}</span>
        </div>
      );
    }

    return (
      <p key={lIdx} className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
        {formatInlineMarkdown(line)}
      </p>
    );
  });
}

// Sample prefilled resume and job description to optimize onboarding and UX
const sampleResumeData = `John Doe
Frontend Developer | Seattle, WA | john.doe@email.com
https://github.com/jdoe-dev | https://linkedin.com/in/jdoe-dev

TECHNICAL SKILLS
Languages: JavaScript, HTML5, CSS3
Frameworks & Libraries: React, Tailwind CSS, Bootstrap
Tools & DevOps: Git, VS Code, Netlify

PROFESSIONAL EXPERIENCE
Junior Frontend Developer | CloudWeb Solutions
March 2024 – Present
• Worked on a team that created high-quality static responsive landing pages using React.
• Identified and fixed various rendering issues on mobile web viewports.
• Implemented minor UI layouts using custom styled utility modules.`;

const sampleJobData = `React Frontend Engineer (Remote)
We are seeking a React Frontend Engineer with strong expertise in TypeScript, state management, and modern styling solutions.

KEY RESPONSIBILITIES:
- Build and maintain user interfaces using React, TypeScript, and modern framework patterns.
- Optimize application performance to achieve lightning-fast loading speeds.
- Manage global states using modern engines such as Zustand or Redux.
- Integrate RESTful APIs and ensure secure JWT/OAuth authentication states.
- Follow mobile-first design principles using Tailwind CSS.`;

export default function CareerCenter() {
  const [activeTab, setActiveTab] = useState<"resume" | "linkedin" | "github" | "flashcards" | "matcher">("resume");
  const [copied, setCopied] = useState(false);
  
  // Flashcard States
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Resume Matcher States
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [matchingFeedback, setMatchingFeedback] = useState<string | null>(null);
  const [isMatching, setIsMatching] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResumeReview = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;
    setIsMatching(true);
    setMatchingFeedback(null);

    const prompt = `Review my resume against this target job description:
    
Resume Text:
${resumeText}

Job Description:
${jobDescription}

Please provide an expert technical audit containing:
1. An ATS Match Score (0% - 100%) formatted EXACTLY like "Match Score: XX%" at the very beginning of the response.
2. Missing Technical Keywords (e.g. React, TS, Next.js, tailwind, Zustand).
3. Actions/Bullet improvements (using STAR method).
4. Formatting warnings (e.g. excessive tables or images).

Respond in clean, highly readable Markdown with bold headings and structured bullet points.`;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "user", content: prompt }
          ]
        })
      });

      const data = await parseApiResponse(response);

      if (!response.ok) {
        throw new Error(data.error || data.details || "Failed to contact the AI Matcher.");
      }
      if (data.error) throw new Error(data.error);
      if (!data.reply) throw new Error("The AI Matcher returned an empty reply.");
      setMatchingFeedback(data.reply);
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setMatchingFeedback("Error: " + message);
    } finally {
      setIsMatching(false);
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev + 1) % technicalFlashcards.length);
    }, 150);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev - 1 + technicalFlashcards.length) % technicalFlashcards.length);
    }, 150);
  };

  const handleLoadDemo = () => {
    setResumeText(sampleResumeData);
    setJobDescription(sampleJobData);
    setMatchingFeedback(null);
  };

  const handleClearDemo = () => {
    setResumeText("");
    setJobDescription("");
    setMatchingFeedback(null);
  };

  // Helper to extract match score percentage if present
  const extractMatchScore = (text: string | null): number | null => {
    if (!text) return null;
    const match = text.match(/Match Score:\s*(\d+)%/i) || text.match(/(\d+)%/);
    if (match) {
      const val = parseInt(match[1]);
      if (val >= 0 && val <= 100) return val;
    }
    return null;
  };

  const matchScore = extractMatchScore(matchingFeedback);

  // Helper to get corresponding category icons in flashcards
  const getCategoryColor = (category: string) => {
    switch (category.toUpperCase()) {
      case "HTML": return "bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400 border-orange-100 dark:border-orange-900/30";
      case "CSS": return "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 border-blue-100 dark:border-blue-900/30";
      case "JAVASCRIPT": return "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-150 dark:border-yellow-900/30";
      case "REACT": return "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-400 border-cyan-100 dark:border-cyan-900/30";
      case "TYPESCRIPT": return "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30";
      case "NEXT.JS": return "bg-zinc-50 text-zinc-700 dark:bg-zinc-950/30 dark:text-zinc-350 border-zinc-200 dark:border-zinc-800";
      default: return "bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400 border-purple-100 dark:border-purple-900/30";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="career-center-parent">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-1 flex flex-col gap-1.5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xs">
        <p className="text-[10px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-3 px-2">
          Career Development Hub
        </p>
        <button
          onClick={() => setActiveTab("resume")}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition group cursor-pointer ${
            activeTab === "resume"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 shadow-3xs border border-indigo-100 dark:border-indigo-900/30"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <FileText size={15} className={activeTab === "resume" ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
            ATS Resume Guide
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition" />
        </button>

        <button
          onClick={() => setActiveTab("github")}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition group cursor-pointer ${
            activeTab === "github"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 shadow-3xs border border-indigo-100 dark:border-indigo-900/30"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <GitBranch size={15} className={activeTab === "github" ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
            GitHub Profile Checklist
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition" />
        </button>

        <button
          onClick={() => setActiveTab("linkedin")}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition group cursor-pointer ${
            activeTab === "linkedin"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 shadow-3xs border border-indigo-100 dark:border-indigo-900/30"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <User size={15} className={activeTab === "linkedin" ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
            LinkedIn Profile Blueprint
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition" />
        </button>

        <button
          onClick={() => setActiveTab("flashcards")}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition group cursor-pointer ${
            activeTab === "flashcards"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 shadow-3xs border border-indigo-100 dark:border-indigo-900/30"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <HelpCircle size={15} className={activeTab === "flashcards" ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
            Technical Flashcards
          </span>
          <span className="px-1.5 py-0.5 text-[8.5px] font-mono bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-md">
            {technicalFlashcards.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("matcher")}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition group cursor-pointer ${
            activeTab === "matcher"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 shadow-3xs border border-indigo-100 dark:border-indigo-900/30"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Sparkles size={15} className={activeTab === "matcher" ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
            AI Resume Matcher
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </button>
      </div>

      {/* Main Content Pane */}
      <div className="lg:col-span-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-xs">
        <AnimatePresence mode="wait">
          {/* ATS Resume View */}
          {activeTab === "resume" && (
            <motion.div
              key="resume"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-base font-extrabold text-zinc-950 dark:text-white flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <FileText size={16} />
                  </div>
                  {careerGuides.resume.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed font-medium">
                  {careerGuides.resume.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <p className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                    <User size={13} />
                    Core Resume Standards
                  </p>
                  <ul className="space-y-3">
                    {careerGuides.resume.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="text-xs text-zinc-600 dark:text-zinc-400 pl-5 relative leading-relaxed font-medium"
                      >
                        <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full border border-indigo-400/40 bg-indigo-50 dark:bg-indigo-950/60" />
                        {formatInlineMarkdown(b)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Template Area */}
                <div className="flex flex-col border border-zinc-150 dark:border-zinc-850 rounded-2xl overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/30">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-150 dark:border-zinc-850 bg-white dark:bg-zinc-900 text-xs font-bold">
                    <span className="text-zinc-700 dark:text-zinc-300">ATS Blueprint Template</span>
                    <button
                      onClick={() => handleCopy(careerGuides.resume.template || "")}
                      className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-850 font-bold transition text-[11px] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-emerald-500 stroke-[3px]" />
                          <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Clipboard size={12} />
                          <span>Copy Template</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 font-mono text-[10px] leading-relaxed h-[240px] overflow-y-auto text-zinc-600 dark:text-zinc-400 select-all scrollbar-thin">
                    {careerGuides.resume.template}
                  </pre>
                </div>
              </div>
            </motion.div>
          )}

          {/* GitHub View */}
          {activeTab === "github" && (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-base font-extrabold text-zinc-950 dark:text-white flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <GitBranch size={16} />
                  </div>
                  {careerGuides.github.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed font-medium">
                  {careerGuides.github.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity size={13} />
                  Optimization Checklist
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {careerGuides.github.bullets.map((b, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 border border-zinc-150 dark:border-zinc-850 rounded-xl bg-zinc-50/20 dark:bg-zinc-900/10 hover:border-indigo-150 dark:hover:border-indigo-900/30 transition duration-300"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center text-xs border border-indigo-100/30 dark:border-indigo-900/20">
                        {i + 1}
                      </span>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium pt-0.5">
                        {formatInlineMarkdown(b)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* LinkedIn View */}
          {activeTab === "linkedin" && (
            <motion.div
              key="linkedin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-base font-extrabold text-zinc-950 dark:text-white flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <User size={16} />
                  </div>
                  {careerGuides.linkedin.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed font-medium">
                  {careerGuides.linkedin.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Briefcase size={13} />
                  Professional Profile Standards
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {careerGuides.linkedin.bullets.map((b, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-4 border border-zinc-150 dark:border-zinc-850 rounded-xl bg-zinc-50/20 dark:bg-zinc-900/10 hover:border-indigo-150 dark:hover:border-indigo-900/30 transition duration-300"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center text-xs border border-indigo-100/30 dark:border-indigo-900/20">
                        {i + 1}
                      </span>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium pt-0.5">
                        {formatInlineMarkdown(b)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Flashcards View */}
          {activeTab === "flashcards" && (
            <motion.div
              key="flashcards"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <div className="self-start mb-6 w-full">
                <h3 className="text-base font-extrabold text-zinc-950 dark:text-white flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <BookOpen size={16} />
                  </div>
                  Bootcamp Technical Flashcards
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium leading-relaxed">
                  Interactive developer review platform. Click on the cards below to perform active study reviews.
                </p>
              </div>

              {/* 3D perspective flip card implementation */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full max-w-md h-[240px] cursor-pointer select-none group relative"
                style={{ perspective: "1000px" }}
                id="technical-flashcard-interactive"
              >
                <motion.div
                  className="w-full h-full relative rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {/* Front Side */}
                  <div
                    className="absolute inset-0 w-full h-full p-8 rounded-2xl bg-white dark:bg-zinc-950 flex flex-col justify-between items-center text-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-md border tracking-wider uppercase ${getCategoryColor(technicalFlashcards[cardIndex].category)}`}>
                        {technicalFlashcards[cardIndex].category}
                      </span>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                        Front
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-white leading-relaxed max-w-xs">
                      {technicalFlashcards[cardIndex].question}
                    </p>

                    <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1.5 hover:text-indigo-500 transition duration-300">
                      <RotateCw size={10} className="animate-spin-slow" />
                      Click to flip & reveal answer
                    </div>
                  </div>

                  {/* Back Side */}
                  <div
                    className="absolute inset-0 w-full h-full p-8 rounded-2xl bg-indigo-50/10 dark:bg-indigo-950/5 border border-indigo-150/40 dark:border-indigo-900/30 flex flex-col justify-between items-center text-center"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-md border tracking-wider uppercase ${getCategoryColor(technicalFlashcards[cardIndex].category)}`}>
                        {technicalFlashcards[cardIndex].category}
                      </span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        Answer
                      </span>
                    </div>

                    <div className="overflow-y-auto max-h-[120px] px-2 w-full pr-1 scrollbar-thin">
                      <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-semibold">
                        {technicalFlashcards[cardIndex].answer}
                      </p>
                    </div>

                    <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <RotateCw size={10} />
                      Click to flip back
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6 mt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevCard();
                  }}
                  className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 transition shadow-2xs cursor-pointer"
                  title="Previous Card"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 font-mono tracking-wide">
                  {cardIndex + 1} / {technicalFlashcards.length}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextCard();
                  }}
                  className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 transition shadow-2xs cursor-pointer"
                  title="Next Card"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* AI Resume Matcher View */}
          {activeTab === "matcher" && (
            <motion.div
              key="matcher"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-extrabold text-zinc-950 dark:text-white flex items-center gap-2.5">
                    <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg">
                      <Sparkles size={16} />
                    </div>
                    AI Resume Matcher & Keyword Optimizer
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed font-medium">
                    Analyze how your draft resume lines up against a target job description and pinpoint ATS gaps instantly.
                  </p>
                </div>

                {/* Prefill Demonstration buttons */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    onClick={handleLoadDemo}
                    className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-400 border border-indigo-100/60 dark:border-indigo-900/40 text-[10px] font-extrabold rounded-lg flex items-center gap-1.5 transition cursor-pointer shadow-3xs"
                    title="Load mock sample credentials to test instantly"
                  >
                    <Sparkles size={11} className="text-indigo-500 animate-pulse" />
                    Load Demo Data
                  </button>
                  {(resumeText || jobDescription) && (
                    <button
                      onClick={handleClearDemo}
                      className="px-2 py-1.5 bg-zinc-50 hover:bg-zinc-150 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 text-[10px] font-bold rounded-lg border border-zinc-200/50 dark:border-zinc-800 transition cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Editor Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
                      Your Resume (Raw Text)
                    </label>
                    <span className="text-[9px] font-mono text-zinc-400">
                      {resumeText.length} chars
                    </span>
                  </div>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume content here..."
                    className="w-full h-[180px] p-4 text-xs font-medium border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition"
                    id="matcher-resume-input"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
                      Target Job Description
                    </label>
                    <span className="text-[9px] font-mono text-zinc-400">
                      {jobDescription.length} chars
                    </span>
                  </div>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste target job specification or career posting specifications here..."
                    className="w-full h-[180px] p-4 text-xs font-medium border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition"
                    id="matcher-job-input"
                  />
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-end pt-1">
                <button
                  onClick={handleResumeReview}
                  disabled={isMatching || !resumeText.trim() || !jobDescription.trim()}
                  className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-extrabold shadow-md hover:shadow-lg hover:shadow-indigo-500/10 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  id="matcher-submit-btn"
                >
                  {isMatching ? (
                    <>
                      <Loader className="animate-spin" size={14} />
                      AI Analyzing Compatibility...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Verify Alignment Compatibility
                    </>
                  )}
                </button>
              </div>

              {/* Results Feedback Box */}
              {matchingFeedback && (
                <div className="mt-6 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/20 dark:bg-zinc-950/25 p-5 space-y-4">
                  {/* ATS Header with Score Gauge */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-150 dark:border-zinc-850">
                    <div className="flex items-center gap-2.5 text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      <Award size={16} />
                      ATS Matcher Evaluation Report
                    </div>

                    {/* Progress Gauge */}
                    {matchScore !== null && (
                      <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-850/80 px-3.5 py-1.5 rounded-xl shadow-3xs">
                        <div className="relative w-8 h-8 flex items-center justify-center">
                          {/* Circle Background SVG */}
                          <svg className="absolute w-full h-full transform -rotate-90">
                            <circle
                              cx="16"
                              cy="16"
                              r="13"
                              className="stroke-zinc-100 dark:stroke-zinc-800"
                              strokeWidth="3"
                              fill="none"
                            />
                            <motion.circle
                              cx="16"
                              cy="16"
                              r="13"
                              className={matchScore >= 80 ? "stroke-emerald-500" : matchScore >= 50 ? "stroke-amber-500" : "stroke-rose-500"}
                              strokeWidth="3"
                              fill="none"
                              strokeDasharray={2 * Math.PI * 13}
                              initial={{ strokeDashoffset: 2 * Math.PI * 13 }}
                              animate={{ strokeDashoffset: 2 * Math.PI * 13 * (1 - matchScore / 100) }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </svg>
                          <span className="text-[10px] font-extrabold font-mono text-zinc-900 dark:text-white mt-0.5">
                            {matchScore}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] font-extrabold text-zinc-400 uppercase tracking-wider leading-none">
                            ATS Score
                          </span>
                          <span className={`text-[10px] font-extrabold leading-tight ${matchScore >= 80 ? "text-emerald-600" : matchScore >= 50 ? "text-amber-600" : "text-rose-600"}`}>
                            {matchScore >= 80 ? "Excellent Match" : matchScore >= 50 ? "Moderate Match" : "Needs Optimization"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="prose prose-sm dark:prose-invert text-xs text-zinc-700 dark:text-zinc-300 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin space-y-2 font-sans leading-relaxed">
                    {renderFeedbackMarkdown(matchingFeedback)}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
