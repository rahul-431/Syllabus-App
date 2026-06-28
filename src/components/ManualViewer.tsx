import { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckSquare,
  FileCode2,
  HelpCircle,
  Link,
  Search,
  Sparkles,
  Award,
  Terminal,
  ExternalLink,
  Clipboard,
  Check,
  BookMarked
} from "lucide-react";
import { curriculumData } from "../data/curriculumData";
import InteractiveTheorySection from "./InteractiveTheorySection";

interface ManualViewerProps {
  onSelectTutor: () => void;
  onSelectQuiz: () => void;
}

function loadCheckedLabsFromStorage(): Record<string, boolean> {
  try {
    const saved = localStorage.getItem("bootcamp_checked_labs");
    if (saved) {
      return JSON.parse(saved) as Record<string, boolean>;
    }
  } catch (e) {
    console.error("Failed to load lab checks:", e);
  }
  return {};
}

export default function ManualViewer({ onSelectQuiz }: ManualViewerProps) {
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedInterviews, setRevealedInterviews] = useState<Record<string, boolean>>({});
  const [checkedLabs, setCheckedLabs] = useState<Record<string, boolean>>(loadCheckedLabsFromStorage);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const currentWeekData = curriculumData.find((w) => w.weekNumber === selectedWeek) || curriculumData[0];

  const handleToggleLabStep = (key: string) => {
    const updated = { ...checkedLabs, [key]: !checkedLabs[key] };
    setCheckedLabs(updated);
    localStorage.setItem("bootcamp_checked_labs", JSON.stringify(updated));
  };

  const handleToggleSolution = (key: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleInterview = (key: string) => {
    setRevealedInterviews((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Search function covering weeks, concepts, resources, and descriptions
  const filteredWeeks = curriculumData.filter((week) => {
    const textPool = `${week.title} ${week.objective} ${week.overview} ${week.theory.map((t) => t.sectionTitle + t.content).join(" ")}`.toLowerCase();
    return textPool.includes(searchQuery.toLowerCase());
  });

  // Calculate overall labs completion percentage
  const totalLabSteps = curriculumData.reduce((acc, week) => acc + week.handsOnLab.steps.length, 0);
  const completedLabStepsCount = Object.values(checkedLabs).filter(Boolean).length;
  const overallProgressPercentage = Math.round((completedLabStepsCount / totalLabSteps) * 100) || 0;

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] gap-4 min-w-0"
      id="manual-viewer-root"
    >
      {/* Sidebar navigation and search — sticky on large screens */}
      <aside className="lg:sticky lg:top-4 lg:self-start flex flex-col gap-3 w-full min-w-0 lg:h-[calc(100dvh-6rem)] shrink-0">
        {/* Search Input */}
        <div className="relative shrink-0 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs bg-white dark:bg-zinc-900 px-3 py-2.5 min-h-11 flex items-center gap-2">
          <Search size={16} className="text-zinc-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search syllabus..."
            className="w-full text-sm outline-none bg-transparent text-zinc-800 dark:text-white py-0.5"
            id="curriculum-search"
          />
        </div>

        {/* Labs Progress Summary card */}
        <div className="shrink-0 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-gradient-to-br from-indigo-50/50 to-white dark:from-indigo-950/20 dark:to-zinc-900 p-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-2">
            <BookMarked size={14} />
            Syllabus Lab Tracker
          </div>
          <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-1.5">
            <div
              className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
              style={{ width: `${overallProgressPercentage}%` }}
            />
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold">
            {completedLabStepsCount} of {totalLabSteps} steps checked off ({overallProgressPercentage}%)
          </p>
        </div>

        {/* Dynamic Syllabus Table of Contents — fills remaining viewport height */}
        <div className="flex flex-col flex-1 min-h-0 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-3 shadow-xs max-h-[min(28rem,55dvh)] lg:max-h-none">
          <p className="shrink-0 text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 px-1">Weekly Modules</p>
          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin -mx-1 px-1">
          {filteredWeeks.length === 0 ? (
            <p className="text-sm text-zinc-400 italic p-2">No matching topics found.</p>
          ) : (
            filteredWeeks.map((week) => (
              <button
                key={week.weekNumber}
                onClick={() => setSelectedWeek(week.weekNumber)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-start justify-between gap-2 transition mb-1 last:mb-0 ${
                  selectedWeek === week.weekNumber
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                }`}
              >
                <span className="flex-1 min-w-0 leading-snug">
                  Week {week.weekNumber}: {week.title}
                </span>
                <span className="shrink-0 text-xs px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded font-mono mt-0.5">
                  W{week.weekNumber}
                </span>
              </button>
            ))
          )}
          </div>
        </div>
      </aside>

      {/* Main Chapter view content */}
      <div className="space-y-4 min-w-0">
        {/* Core title and quick shortcuts */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-xs font-bold text-indigo-700 dark:text-indigo-400 rounded-full uppercase tracking-wider font-mono">
                Week {currentWeekData.weekNumber} Curriculum
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white mt-1.5">
                {currentWeekData.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onSelectQuiz}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-xs transition"
              >
                <Award size={13} />
                Weekly Quiz
              </button>
            </div>
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800 rounded-xl">
            <h4 className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <BookOpen size={12} />
              Learning Objective
            </h4>
            <p className="text-base text-zinc-700 dark:text-zinc-300 font-medium">{currentWeekData.objective}</p>
          </div>

          <div className="prose prose-sm dark:prose-invert text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Module Overview</h4>
            <p>{currentWeekData.overview}</p>
          </div>
        </div>

        {/* Theory Section Lectures */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
          <h3 className="text-base font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <Terminal size={14} className="text-indigo-600" />
            Lecture Materials & Technical Core
          </h3>

          <div className="space-y-6 divide-y divide-zinc-100 dark:divide-zinc-800">
            {currentWeekData.theory.map((item, idx) => (
              <div key={idx} className={`space-y-4 ${idx > 0 ? "pt-6" : ""}`}>
                <InteractiveTheorySection
                  sectionTitle={item.sectionTitle}
                  content={item.content}
                  weekNumber={currentWeekData.weekNumber}
                />

                {item.codeSnippet && (
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                    <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      <span>Source code block</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleCopyCode(item.codeSnippet!.code, `code-${idx}`)}
                          className="flex items-center gap-1 text-zinc-400 hover:text-white transition cursor-pointer"
                        >
                          {copiedText === `code-${idx}` ? (
                            <Check size={10} className="text-emerald-500" />
                          ) : (
                            <Clipboard size={10} />
                          )}
                          Copy Code
                        </button>
                      </div>
                    </div>
                    <pre className="p-4 overflow-x-auto scrollbar-thin text-sm font-mono text-zinc-300 leading-normal whitespace-pre">
                      {item.codeSnippet.code}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Daily Schedule Table */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
          <h3 className="text-base font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <Calendar size={14} className="text-indigo-600" />
            Weekly Daily Track List
          </h3>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[520px] text-left text-sm border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="px-4 py-3 font-bold text-zinc-700 dark:text-zinc-300 w-24">Day</th>
                  <th className="px-4 py-3 font-bold text-zinc-700 dark:text-zinc-300 w-48">Core Study Topic</th>
                  <th className="px-4 py-3 font-bold text-zinc-700 dark:text-zinc-300">Technical details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {currentWeekData.dailySchedule.map((day, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 text-zinc-800 dark:text-zinc-200">
                    <td className="px-4 py-3 font-bold text-zinc-900 dark:text-white">{day.day}</td>
                    <td className="px-4 py-3 font-semibold text-indigo-600 dark:text-indigo-400">{day.topic}</td>
                    <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">{day.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hands-on Labs checklist & project specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Hands-on Lab checklist */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <CheckSquare size={13} className="text-indigo-600" />
              Hands-on Lab: {currentWeekData.handsOnLab.title}
            </h4>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Complete these actionable steps. Mark them off to track your development progress.</p>

            <ul className="space-y-2 pt-2">
              {currentWeekData.handsOnLab.steps.map((step, idx) => {
                const stepKey = `${currentWeekData.weekNumber}-${idx}`;
                return (
                  <li
                    key={idx}
                    onClick={() => handleToggleLabStep(stepKey)}
                    className="flex items-start gap-3 p-2.5 rounded-lg border border-zinc-100 dark:border-zinc-850 bg-zinc-50/30 dark:bg-zinc-950/20 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedLabs[stepKey]}
                      onChange={() => {}} // handled by click
                      className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 flex-shrink-0 cursor-pointer"
                    />
                    <span className={`text-sm text-zinc-700 dark:text-zinc-300 font-medium ${checkedLabs[stepKey] ? "line-through opacity-50" : ""}`}>
                      {step}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Weekly Mini-Project Specifications */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <Award size={13} className="text-indigo-600" />
              Weekly Mini Project Specs
            </h4>
            <div className="space-y-2">
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{currentWeekData.miniProject.title}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-normal">{currentWeekData.miniProject.description}</p>
            </div>

            <div className="space-y-1.5 pt-2">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Required Specifications</p>
              <ul className="space-y-1">
                {currentWeekData.miniProject.requirements.map((req, i) => (
                  <li
                    key={i}
                    className="text-sm text-zinc-600 dark:text-zinc-400 pl-3 relative before:absolute before:left-0 before:top-1.5 before:w-1 before:h-1 before:bg-indigo-600 before:rounded-full"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Coding Challenge Panel */}
        {currentWeekData.codingExercises.map((exercise, idx) => {
          const solutionKey = `exercise-${currentWeekData.weekNumber}-${idx}`;
          const isRevealed = !!revealedSolutions[solutionKey];

          return (
            <div key={idx} className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
              <h3 className="text-base font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
                <FileCode2 size={14} className="text-indigo-600" />
                Standard Coding Challenge & Interactive Practice
              </h3>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">{exercise.title}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{exercise.description}</p>
              </div>

              {/* Code Panel */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  <span>Starting code sandbox</span>
                  <button
                    onClick={() => handleCopyCode(exercise.startingCode, solutionKey + "-starting")}
                    className="text-indigo-400 hover:text-indigo-300 transition flex items-center gap-1 cursor-pointer"
                  >
                    {copiedText === solutionKey + "-starting" ? <Check size={10} className="text-emerald-500" /> : <Clipboard size={10} />}
                    {copiedText === solutionKey + "-starting" ? "Copied" : "Copy Template"}
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto scrollbar-thin text-sm font-mono text-emerald-400 leading-normal">
                  {exercise.startingCode}
                </pre>
              </div>

              {/* Revealed solutions section */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => handleToggleSolution(solutionKey)}
                  className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300 text-sm font-bold rounded-xl transition cursor-pointer"
                >
                  {isRevealed ? "Hide Approved Solution" : "Reveal Expert Solution"}
                </button>
              </div>

              {isRevealed && (
                <div className="border border-emerald-200 dark:border-emerald-900 rounded-xl overflow-hidden bg-zinc-950 mt-4">
                  <div className="flex items-center justify-between px-4 py-2 bg-emerald-950/25 border-b border-emerald-900 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <span>Approved Solution File</span>
                    <button
                      onClick={() => handleCopyCode(exercise.solution, solutionKey)}
                      className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1"
                    >
                      {copiedText === solutionKey ? <Check size={10} /> : <Clipboard size={10} />}
                      {copiedText === solutionKey ? "Copied" : "Copy Solution"}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto scrollbar-thin text-sm font-mono text-zinc-300 leading-normal">
                    {exercise.solution}
                  </pre>
                </div>
              )}
            </div>
          );
        })}

        {/* Interview Prep Questions */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
          <h3 className="text-base font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <HelpCircle size={14} className="text-indigo-600" />
            Interview Practice Core Prep
          </h3>

          <div className="space-y-4 pt-2">
            {currentWeekData.interviewQuestions.map((q, idx) => {
              const qKey = `q-${currentWeekData.weekNumber}-${idx}`;
              const isRevealed = !!revealedInterviews[qKey];

              return (
                <div key={idx} className="p-4 border border-zinc-150 dark:border-zinc-800 rounded-xl bg-zinc-50/25 dark:bg-zinc-900/40 space-y-2">
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white flex items-start gap-2 leading-relaxed">
                    <span className="flex-shrink-0 w-5 h-5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center text-xs">
                      Q
                    </span>
                    <span className="flex-1 pt-0.5">{q.question}</span>
                  </h4>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => handleToggleInterview(qKey)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      {isRevealed ? "Hide Response Answer" : "View Expert Response Guidelines"}
                    </button>
                  </div>

                  {isRevealed && (
                    <div className="text-sm text-zinc-600 dark:text-zinc-400 pl-7 border-l-2 border-indigo-500 pt-2 leading-relaxed whitespace-pre-wrap">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Prompt and Recommended Resources panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* AI Prompts examples */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <Sparkles size={13} className="text-indigo-600" />
              Syllabus Prompt Engineering Guides
            </h4>

            {currentWeekData.aiPrompts.map((promptItem, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  <span>Tool Context: {promptItem.tool}</span>
                  <button
                    onClick={() => handleCopyCode(promptItem.prompt, `prompt-${idx}`)}
                    className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                  >
                    {copiedText === `prompt-${idx}` ? <Check size={10} /> : <Clipboard size={10} />}
                    {copiedText === `prompt-${idx}` ? "Copied" : "Copy Prompt"}
                  </button>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-700 dark:text-zinc-300 font-medium italic border rounded-lg whitespace-pre-wrap leading-relaxed">
                  "{promptItem.prompt}"
                </div>
                <p className="text-sm text-zinc-400 font-semibold italic">Purpose: {promptItem.purpose}</p>
              </div>
            ))}
          </div>

          {/* Study Resources */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <Link size={13} className="text-indigo-600" />
              Recommended Study Resources
            </h4>

            <div className="space-y-3 pt-2">
              {currentWeekData.resources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 border border-zinc-100 dark:border-zinc-850 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/30 hover:border-indigo-200 hover:bg-indigo-50/10 transition cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 rounded-md font-bold uppercase font-mono">
                      {res.type}
                    </span>
                    <span className="text-sm text-zinc-800 dark:text-zinc-200 font-semibold">{res.title}</span>
                  </div>
                  <ExternalLink size={12} className="text-zinc-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
