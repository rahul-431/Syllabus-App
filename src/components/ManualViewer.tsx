import { useState, useEffect } from "react";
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

export default function ManualViewer({ onSelectTutor: _onSelectTutor, onSelectQuiz }: ManualViewerProps) {
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedInterviews, setRevealedInterviews] = useState<Record<string, boolean>>({});
  const [checkedLabs, setCheckedLabs] = useState<Record<string, boolean>>({});
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Load progress checks on mount
  useEffect(() => {
    const saved = localStorage.getItem("bootcamp_checked_labs");
    if (saved) {
      try {
        setCheckedLabs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load lab checks:", e);
      }
    }
  }, []);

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
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="manual-viewer-root">
      {/* Sidebar navigation and search */}
      <div className="lg:col-span-1 flex flex-col gap-4">
        {/* Search Input */}
        <div className="relative border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs bg-white dark:bg-zinc-900 px-3 py-1.5 flex items-center gap-2">
          <Search size={14} className="text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search syllabus..."
            className="w-full text-xs outline-none bg-transparent text-zinc-800 dark:text-white"
            id="curriculum-search"
          />
        </div>

        {/* Labs Progress Summary card */}
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl bg-gradient-to-br from-indigo-50/50 to-white dark:from-indigo-950/20 dark:to-zinc-900 p-4 shadow-xs">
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
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold">
            {completedLabStepsCount} of {totalLabSteps} steps checked off ({overallProgressPercentage}%)
          </p>
        </div>

        {/* Dynamic Syllabus Table of Contents */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xs flex flex-col gap-1 max-h-[380px] overflow-y-auto scrollbar-thin">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 px-1">Weekly Modules</p>
          {filteredWeeks.length === 0 ? (
            <p className="text-xs text-zinc-400 italic p-2">No matching topics found.</p>
          ) : (
            filteredWeeks.map((week) => (
              <button
                key={week.weekNumber}
                onClick={() => setSelectedWeek(week.weekNumber)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
                  selectedWeek === week.weekNumber
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                }`}
              >
                <span className="truncate">Week {week.weekNumber}: {week.title}</span>
                <span className="text-[9px] px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded font-mono">
                  W{week.weekNumber}
                </span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Chapter view content */}
      <div className="lg:col-span-3 space-y-6">
        {/* Core title and quick shortcuts */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[10px] font-bold text-indigo-700 dark:text-indigo-400 rounded-full uppercase tracking-wider font-mono">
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
            <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">{currentWeekData.objective}</p>
          </div>

          <div className="prose prose-sm dark:prose-invert text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Module Overview</h4>
            <p>{currentWeekData.overview}</p>
          </div>
        </div>

        {/* Theory Section Lectures */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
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
                    <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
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
                    <pre className="p-4 overflow-x-auto scrollbar-thin text-xs font-mono text-zinc-300 leading-normal whitespace-pre">
                      {item.codeSnippet.code}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Daily Schedule Table */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <Calendar size={14} className="text-indigo-600" />
            Weekly Daily Track List
          </h3>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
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
                    <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400 leading-relaxed text-[11px]">{day.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hands-on Labs checklist & project specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hands-on Lab checklist */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <CheckSquare size={13} className="text-indigo-600" />
              Hands-on Lab: {currentWeekData.handsOnLab.title}
            </h4>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Complete these actionable steps. Mark them off to track your development progress.</p>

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
                    <span className={`text-xs text-zinc-700 dark:text-zinc-300 font-medium ${checkedLabs[stepKey] ? "line-through opacity-50" : ""}`}>
                      {step}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Weekly Mini-Project Specifications */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <Award size={13} className="text-indigo-600" />
              Weekly Mini Project Specs
            </h4>
            <div className="space-y-2">
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{currentWeekData.miniProject.title}</p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-normal">{currentWeekData.miniProject.description}</p>
            </div>

            <div className="space-y-1.5 pt-2">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Required Specifications</p>
              <ul className="space-y-1">
                {currentWeekData.miniProject.requirements.map((req, i) => (
                  <li
                    key={i}
                    className="text-[11px] text-zinc-600 dark:text-zinc-400 pl-3 relative before:absolute before:left-0 before:top-1.5 before:w-1 before:h-1 before:bg-indigo-600 before:rounded-full"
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
            <div key={idx} className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
                <FileCode2 size={14} className="text-indigo-600" />
                Standard Coding Challenge & Interactive Practice
              </h3>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">{exercise.title}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{exercise.description}</p>
              </div>

              {/* Code Panel */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  <span>Starting code sandbox</span>
                  <button
                    onClick={() => handleCopyCode(exercise.startingCode, solutionKey + "-starting")}
                    className="text-indigo-400 hover:text-indigo-300 transition flex items-center gap-1 cursor-pointer"
                  >
                    {copiedText === solutionKey + "-starting" ? <Check size={10} className="text-emerald-500" /> : <Clipboard size={10} />}
                    {copiedText === solutionKey + "-starting" ? "Copied" : "Copy Template"}
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto scrollbar-thin text-xs font-mono text-emerald-400 leading-normal">
                  {exercise.startingCode}
                </pre>
              </div>

              {/* Revealed solutions section */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => handleToggleSolution(solutionKey)}
                  className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  {isRevealed ? "Hide Approved Solution" : "Reveal Expert Solution"}
                </button>
              </div>

              {isRevealed && (
                <div className="border border-emerald-200 dark:border-emerald-900 rounded-xl overflow-hidden bg-zinc-950 mt-4">
                  <div className="flex items-center justify-between px-4 py-2 bg-emerald-950/25 border-b border-emerald-900 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                    <span>Approved Solution File</span>
                    <button
                      onClick={() => handleCopyCode(exercise.solution, solutionKey)}
                      className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1"
                    >
                      {copiedText === solutionKey ? <Check size={10} /> : <Clipboard size={10} />}
                      {copiedText === solutionKey ? "Copied" : "Copy Solution"}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto scrollbar-thin text-xs font-mono text-zinc-300 leading-normal">
                    {exercise.solution}
                  </pre>
                </div>
              )}
            </div>
          );
        })}

        {/* Interview Prep Questions */}
        <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-3 flex items-center gap-2">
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
                    <span className="flex-shrink-0 w-5 h-5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center text-[10px]">
                      Q
                    </span>
                    <span className="flex-1 pt-0.5">{q.question}</span>
                  </h4>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => handleToggleInterview(qKey)}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      {isRevealed ? "Hide Response Answer" : "View Expert Response Guidelines"}
                    </button>
                  </div>

                  {isRevealed && (
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 pl-7 border-l-2 border-indigo-500 pt-2 leading-relaxed whitespace-pre-wrap">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Prompt and Recommended Resources panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* AI Prompts examples */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider border-b pb-2 flex items-center gap-1.5">
              <Sparkles size={13} className="text-indigo-600" />
              Syllabus Prompt Engineering Guides
            </h4>

            {currentWeekData.aiPrompts.map((promptItem, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  <span>Tool Context: {promptItem.tool}</span>
                  <button
                    onClick={() => handleCopyCode(promptItem.prompt, `prompt-${idx}`)}
                    className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                  >
                    {copiedText === `prompt-${idx}` ? <Check size={10} /> : <Clipboard size={10} />}
                    {copiedText === `prompt-${idx}` ? "Copied" : "Copy Prompt"}
                  </button>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-950 text-xs text-zinc-700 dark:text-zinc-300 font-medium italic border rounded-lg whitespace-pre-wrap leading-relaxed">
                  "{promptItem.prompt}"
                </div>
                <p className="text-[10px] text-zinc-400 font-semibold italic">Purpose: {promptItem.purpose}</p>
              </div>
            ))}
          </div>

          {/* Study Resources */}
          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-xs space-y-4">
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
                    <span className="text-[9px] px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 rounded-md font-bold uppercase font-mono">
                      {res.type}
                    </span>
                    <span className="text-xs text-zinc-800 dark:text-zinc-200 font-semibold">{res.title}</span>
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
