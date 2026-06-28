import { useState, useEffect, type MouseEvent } from "react";
import {
  Globe,
  Layers,
  Shield,
  GitBranch,
  Navigation,
  Rocket,
  Sparkles,
  Eye,
  EyeOff,
  Trophy,
  Check,
  Bookmark,
  Info,
  HelpCircle,
  Cpu,
  BookmarkCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Concept {
  term: string;
  description: string;
}

interface ParsedTheory {
  introText: string;
  concepts: Concept[];
  outroText: string;
}

interface InteractiveTheorySectionProps {
  sectionTitle: string;
  content: string;
  weekNumber: number;
}

// Custom parser to split raw theory content into introductory paragraphs and key term lists
function parseTheoryContent(content: string): ParsedTheory {
  const lines = content.split("\n");
  const concepts: Concept[] = [];
  const introLines: string[] = [];
  const outroLines: string[] = [];
  let isCollectingConcepts = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Matches standard lists like:
    // "- **DNS (Domain Name System)**: Resolves..."
    // "1. **DOM Tree**: The browser..."
    // "- **app/**: The root folder..."
    const conceptMatch = trimmed.match(/^(?:-|\d+\.)\s+\*\*(.*?)\*\*:\s*(.*)/s);

    if (conceptMatch) {
      isCollectingConcepts = true;
      concepts.push({
        term: conceptMatch[1].trim(),
        description: conceptMatch[2].trim(),
      });
    } else {
      if (isCollectingConcepts) {
        outroLines.push(trimmed);
      } else {
        introLines.push(trimmed);
      }
    }
  }

  return {
    introText: introLines.join("\n\n"),
    concepts,
    outroText: outroLines.join("\n\n"),
  };
}

// Contextual icon selector based on key terms
function getConceptIcon(term: string) {
  const termLower = term.toLowerCase();
  if (
    termLower.includes("dns") ||
    termLower.includes("http") ||
    termLower.includes("url") ||
    termLower.includes("web") ||
    termLower.includes("client") ||
    termLower.includes("server") ||
    termLower.includes("request") ||
    termLower.includes("network")
  ) {
    return <Globe className="w-4 h-4 text-emerald-500" />;
  }
  if (
    termLower.includes("dom") ||
    termLower.includes("cssom") ||
    termLower.includes("tree") ||
    termLower.includes("render") ||
    termLower.includes("layout") ||
    termLower.includes("paint") ||
    termLower.includes("box model")
  ) {
    return <Layers className="w-4 h-4 text-blue-500" />;
  }
  if (
    termLower.includes("semantic") ||
    termLower.includes("html") ||
    termLower.includes("form") ||
    termLower.includes("access") ||
    termLower.includes("a11y") ||
    termLower.includes("seo")
  ) {
    return <BookmarkCheck className="w-4 h-4 text-amber-500" />;
  }
  if (
    termLower.includes("git") ||
    termLower.includes("branch") ||
    termLower.includes("merge") ||
    termLower.includes("rebase") ||
    termLower.includes("conflict") ||
    termLower.includes("pr") ||
    termLower.includes("pull request") ||
    termLower.includes("stash") ||
    termLower.includes("commit")
  ) {
    return <GitBranch className="w-4 h-4 text-violet-500" />;
  }
  if (
    termLower.includes("state") ||
    termLower.includes("prop") ||
    termLower.includes("hook") ||
    termLower.includes("effect") ||
    termLower.includes("zustand") ||
    termLower.includes("redux") ||
    termLower.includes("context")
  ) {
    return <Cpu className="w-4 h-4 text-cyan-500" />;
  }
  if (
    termLower.includes("type") ||
    termLower.includes("interface") ||
    termLower.includes("safety") ||
    termLower.includes("zod")
  ) {
    return <Shield className="w-4 h-4 text-rose-500" />;
  }
  if (
    termLower.includes("next") ||
    termLower.includes("router") ||
    termLower.includes("routing") ||
    termLower.includes("route")
  ) {
    return <Navigation className="w-4 h-4 text-teal-500" />;
  }
  if (
    termLower.includes("build") ||
    termLower.includes("production") ||
    termLower.includes("deploy") ||
    termLower.includes("vercel") ||
    termLower.includes("cloud")
  ) {
    return <Rocket className="w-4 h-4 text-orange-500" />;
  }
  return <Sparkles className="w-4 h-4 text-indigo-500" />;
}

// Inline formatting helper for backticks (e.g. `useEffect` => styled element)
function formatMarkdownText(text: string) {
  if (!text) return "";
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      const code = part.slice(1, -1);
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 mx-0.5 font-mono text-[10.5px] font-bold bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400 rounded-md shadow-2xs"
        >
          {code}
        </code>
      );
    }
    return part;
  });
}

export default function InteractiveTheorySection({
  sectionTitle,
  content,
  weekNumber,
}: InteractiveTheorySectionProps) {
  const { introText, concepts, outroText } = parseTheoryContent(content);

  // States
  const [viewMode, setViewMode] = useState<"cards" | "article">("cards");
  const [practiceMode, setPracticeMode] = useState<boolean>(false);
  const [revealedConcepts, setRevealedConcepts] = useState<Record<string, boolean>>({});
  const [masteredConcepts, setMasteredConcepts] = useState<Record<string, boolean>>({});

  // Scoped unique identifier key for local storage
  const storagePrefix = `week-${weekNumber}-sec-${sectionTitle.replace(/[^a-zA-Z0-9]/g, "")}`;

  // Load mastered concepts state
  useEffect(() => {
    const saved = localStorage.getItem(`bootcamp_mastered_concepts_${storagePrefix}`);
    if (saved) {
      try {
        setMasteredConcepts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse mastered concepts:", e);
      }
    }
  }, [storagePrefix]);

  const toggleMastery = (term: string, e: MouseEvent) => {
    e.stopPropagation(); // Prevent card reveal action when ticking mastery
    const updated = { ...masteredConcepts, [term]: !masteredConcepts[term] };
    setMasteredConcepts(updated);
    localStorage.setItem(
      `bootcamp_mastered_concepts_${storagePrefix}`,
      JSON.stringify(updated)
    );
  };

  const toggleReveal = (term: string) => {
    setRevealedConcepts((prev) => ({ ...prev, [term]: !prev[term] }));
  };

  const handleRevealAll = () => {
    const allRevealed: Record<string, boolean> = {};
    concepts.forEach((c) => {
      allRevealed[c.term] = true;
    });
    setRevealedConcepts(allRevealed);
  };

  const handleHideAll = () => {
    setRevealedConcepts({});
  };

  // Calculations
  const totalConcepts = concepts.length;
  const masteredCount = Object.values(masteredConcepts).filter(Boolean).length;
  const masteryPercentage =
    totalConcepts > 0 ? Math.round((masteredCount / totalConcepts) * 100) : 0;
  const isFullyMastered = masteryPercentage === 100 && totalConcepts > 0;

  // Render a clean fallback if there are no list elements parsed
  if (concepts.length === 0) {
    return (
      <div className="space-y-3" id={`theory-raw-${storagePrefix}`}>
        <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
          {sectionTitle}
        </h4>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap">
          {formatMarkdownText(content)}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-6 last:border-b-0 last:pb-0" id={`theory-section-${storagePrefix}`}>
      {/* Header section with Mastery Badge and view modes controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
          {sectionTitle}
        </h4>

        {/* Action Controls Panel */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Recall Practice Mode Button */}
          {viewMode === "cards" && (
            <button
              onClick={() => {
                setPracticeMode(!practiceMode);
                if (!practiceMode) handleHideAll();
              }}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                practiceMode
                  ? "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30 shadow-xs"
                  : "bg-zinc-100 dark:bg-zinc-800/60 hover:bg-zinc-250 text-zinc-600 dark:text-zinc-300 border border-transparent"
              }`}
              title="Hide definitions for active study practice"
            >
              {practiceMode ? <EyeOff size={11} /> : <Eye size={11} />}
              Practice Mode {practiceMode ? "ON" : "OFF"}
            </button>
          )}

          {/* View Switcher Controls */}
          <div className="bg-zinc-100 dark:bg-zinc-800 p-0.5 rounded-lg flex border border-zinc-200/50 dark:border-zinc-700/40">
            <button
              onClick={() => setViewMode("cards")}
              className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition cursor-pointer ${
                viewMode === "cards"
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              Interactive Cards
            </button>
            <button
              onClick={() => setViewMode("article")}
              className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition cursor-pointer ${
                viewMode === "article"
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              Classic Reader
            </button>
          </div>
        </div>
      </div>

      {/* Intro Text Block */}
      {introText && (
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
          {formatMarkdownText(introText)}
        </p>
      )}

      {/* Mastery Progress tracker bar */}
      <div className="bg-zinc-50 dark:bg-zinc-950/20 rounded-xl p-3 border border-zinc-150 dark:border-zinc-850 flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
            <span className="flex items-center gap-1">
              <Bookmark size={11} className="text-indigo-500" />
              Syllabus Core Concepts Mastery
            </span>
            <span>
              {masteredCount} of {totalConcepts} Understood ({masteryPercentage}%)
            </span>
          </div>
          <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                isFullyMastered
                  ? "bg-emerald-500 dark:bg-emerald-400"
                  : "bg-indigo-600 dark:bg-indigo-400"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${masteryPercentage}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Celebration Trophy Badge */}
        <AnimatePresence>
          {isFullyMastered && (
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 rounded-lg flex items-center gap-1 text-[10px] font-bold shadow-xs flex-shrink-0"
            >
              <Trophy size={11} className="text-amber-500 animate-bounce" />
              100% Core Mastery
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Render based on selected layout flow */}
      <AnimatePresence mode="wait">
        {viewMode === "cards" ? (
          <motion.div
            key="cards"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1"
          >
            {/* Quick Practice Mode Options */}
            {practiceMode && (
              <div className="md:col-span-2 bg-amber-500/5 border border-amber-500/10 dark:border-amber-500/20 p-2.5 rounded-xl flex items-center justify-between gap-3 text-[11px] text-amber-700 dark:text-amber-400 font-semibold mb-1">
                <span className="flex items-center gap-1.5">
                  <Info size={13} className="text-amber-500" />
                  Active Recall: Cards are hidden! Click individual cards to test yourself and reveal meanings.
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handleRevealAll}
                    className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950/40 hover:bg-amber-200 text-amber-800 dark:text-amber-300 rounded font-bold border border-amber-200 dark:border-amber-900/40 transition cursor-pointer"
                  >
                    Reveal All
                  </button>
                  <button
                    onClick={handleHideAll}
                    className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-250 text-zinc-700 dark:text-zinc-300 rounded font-bold border border-zinc-200 dark:border-zinc-700 transition cursor-pointer"
                  >
                    Hide All
                  </button>
                </div>
              </div>
            )}

            {/* Render Bento Cards */}
            {concepts.map((concept, cIdx) => {
              const isMastered = !!masteredConcepts[concept.term];
              const isRevealed = !practiceMode || !!revealedConcepts[concept.term];

              return (
                <motion.div
                  key={cIdx}
                  onClick={() => {
                    if (practiceMode) toggleReveal(concept.term);
                  }}
                  className={`group relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-3 select-none ${
                    practiceMode && !isRevealed ? "cursor-pointer hover:border-amber-300 hover:shadow-xs" : ""
                  } ${
                    isMastered
                      ? "bg-emerald-500/2 dark:bg-emerald-500/1 border-emerald-200 dark:border-emerald-950/50 hover:border-emerald-300 dark:hover:border-emerald-900"
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-indigo-200 dark:hover:border-indigo-950 hover:shadow-xs"
                  }`}
                  whileHover={{ y: -2 }}
                  layout
                >
                  <div className="space-y-2">
                    {/* Card Title Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-150 dark:border-zinc-850 group-hover:bg-indigo-50/20 dark:group-hover:bg-indigo-950/25 group-hover:border-indigo-150 dark:group-hover:border-indigo-900 transition">
                          {getConceptIcon(concept.term)}
                        </div>
                        <h5 className="text-[12px] sm:text-xs font-bold text-zinc-900 dark:text-white leading-tight">
                          {concept.term}
                        </h5>
                      </div>

                      {/* Mastery Check Button */}
                      <button
                        onClick={(e) => toggleMastery(concept.term, e)}
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all cursor-pointer ${
                          isMastered
                            ? "bg-emerald-500 border-emerald-500 text-white shadow-xs shadow-emerald-500/20"
                            : "border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700 hover:border-indigo-500 hover:text-indigo-500"
                        }`}
                        title={isMastered ? "Mark as Uncompleted" : "Mark as Mastered"}
                      >
                        <Check size={11} className={isMastered ? "stroke-[3px]" : ""} />
                      </button>
                    </div>

                    {/* Card Body (With active recall toggling support) */}
                    <div className="pt-1">
                      {isRevealed ? (
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition duration-300">
                          {formatMarkdownText(concept.description)}
                        </p>
                      ) : (
                        <div className="py-4 px-2 rounded-lg bg-amber-500/2 dark:bg-amber-500/1 border border-dashed border-amber-300/40 dark:border-amber-900/30 flex flex-col items-center justify-center text-center gap-1.5 transition duration-300">
                          <HelpCircle size={14} className="text-amber-500 animate-pulse" />
                          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400">
                            Active Recall Active
                          </span>
                          <span className="text-[9px] text-zinc-400 font-semibold uppercase tracking-wider">
                            Click card to reveal
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card bottom footer detail */}
                  <div className="flex items-center justify-between text-[9px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider mt-1.5">
                    <span className="font-mono">Concept #{cIdx + 1}</span>
                    {practiceMode && isRevealed && (
                      <span className="text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                        <Check size={10} /> Active Recalled
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="article"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 pt-1"
          >
            {/* Beautiful Linear reading flows */}
            <div className="bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850/80 rounded-2xl p-5 space-y-4">
              {concepts.map((concept, cIdx) => {
                const isMastered = !!masteredConcepts[concept.term];
                return (
                  <div
                    key={cIdx}
                    className="flex items-start gap-4 pb-4 last:pb-0 border-b border-zinc-150 dark:border-zinc-850/50 last:border-b-0"
                  >
                    {/* Mastery button */}
                    <button
                      onClick={(e) => toggleMastery(concept.term, e)}
                      className={`w-5 h-5 mt-0.5 rounded-md flex items-center justify-center border transition-all flex-shrink-0 cursor-pointer ${
                        isMastered
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "border-zinc-200 dark:border-zinc-850 text-zinc-300 dark:text-zinc-700 hover:border-indigo-500"
                      }`}
                    >
                      <Check size={11} className={isMastered ? "stroke-[3px]" : ""} />
                    </button>

                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-zinc-150 dark:bg-zinc-900 rounded text-zinc-500">
                          {cIdx + 1}
                        </span>
                        <h5 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                          {concept.term}
                        </h5>
                        {isMastered && (
                          <span className="px-1.5 py-0.5 text-[8.5px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-md uppercase tracking-wider border border-emerald-250/20">
                            Mastered
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap font-medium">
                        {formatMarkdownText(concept.description)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outro text block */}
      {outroText && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed italic font-medium">
          {formatMarkdownText(outroText)}
        </p>
      )}
    </div>
  );
}
