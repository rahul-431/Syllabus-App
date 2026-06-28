import { useState, useEffect } from "react";
import {
  BookOpen,
  Terminal,
  GraduationCap,
  Sparkles,
  Briefcase,

  Award,
  Clock
} from "lucide-react";
import { curriculumData } from "./data/curriculumData";
import ManualViewer from "./components/ManualViewer";
import AITutor from "./components/AITutor";
import CareerCenter from "./components/CareerCenter";
import CheatSheetViewer from "./components/CheatSheetViewer";
import InteractiveQuiz from "./components/InteractiveQuiz";

export default function App() {
  const [activeTab, setActiveTab] = useState<"handbook" | "tutor" | "career" | "cheatsheets" | "quiz">("handbook");
  const [currentTime, setCurrentTime] = useState("");
  const [currentWeek, setCurrentWeek] = useState(1);
  const [mottoIdx, setMottoIdx] = useState(0);

  const MOTTOS = [
    "Modern Frontend Engineering Bootcamp (12 Weeks)",
    "Ship Fast & Build Smarter with AI Assistants ⚡",
    "Type Less, Think More, Orchestrate Code 🚀",
    "Where Human Intent Meets Machine Precision 🧠"
  ];

  // Local date & time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync Dark Theme settings
 
  const activeWeekData = curriculumData.find((w) => w.weekNumber === currentWeek) || curriculumData[0];

  const tabClass = (tab: typeof activeTab) =>
    `px-3.5 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
      activeTab === tab
        ? "bg-white/20 text-white border border-white/20 shadow-sm backdrop-blur-sm"
        : "text-indigo-100/70 hover:bg-white/10 hover:text-white/95 border border-transparent"
    }`;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans transition-colors duration-200" id="applet-main-canvas">
      {/* Top Header Navigation Rail */}
      <header className=" bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-5 py-2.5">
        <div className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo and institute info */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none group"
          onClick={() => setMottoIdx((prev) => (prev + 1) % MOTTOS.length)}
          title="Click to cycle engineering mottos! ⚡"
        >
          <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-md shadow-indigo-600/10 flex items-center justify-center group-hover:scale-110 transition duration-200">
            <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-zinc-900 dark:text-white font-display flex items-center gap-1.5">
              <span className="bg-linear-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Frontend Development with AI
              </span>
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold transition-all duration-300">
              {MOTTOS[mottoIdx]}
            </p>
          </div>
        </div>

        {/* Live system metadata & Actions */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Local date & time */}
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-sm text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/50 px-2.5 py-1 rounded-lg">
            <Clock size={11} className="shrink-0" />
            <span className="tabular-nums tracking-tight">{currentTime || "Loading…"}</span>
          </div>

          {/* <div className="flex items-center gap-2">
          
            <button
              onClick={toggleTheme}
              className="p-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 rounded-xl text-zinc-600 dark:text-zinc-300 transition cursor-pointer"
              title="Toggle Dark Mode"
              id="theme-toggler-btn"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div> */}
        </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1400px] mx-auto w-full min-w-0 px-4 sm:px-5 py-4 space-y-4">
        {/* Hero banner + in-box navigation */}
        <div className="rounded-2xl overflow-hidden border border-indigo-900/25 dark:border-indigo-800/35 bg-linear-to-br from-slate-800 via-indigo-950 to-slate-900 text-zinc-100 shadow-lg relative my-2 mb-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.12),transparent_50%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(79,70,229,0.08),transparent_45%)]" />

          <div className="relative p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/10 text-xs font-semibold rounded-full uppercase tracking-wider text-indigo-100/90 border border-white/10">
                <Sparkles size={10} />
                Interactive Bootcamp Experience
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-display text-white/95">
                Welcome to the Modern Frontend Syllabus!
              </h2>
              <p className="text-sm text-indigo-100/80 leading-relaxed font-medium max-w-lg">
                Explore the 12-week blueprint curriculum, test your retention with real-time graded quizzes, and ask questions directly to our AI technical tutor.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-3 sm:gap-4 bg-black/20 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/10 w-full md:w-auto justify-around sm:justify-start shrink-0">
              <div className="text-center px-3 sm:px-4 border-r border-white/10">
                <p className="text-2xl font-extrabold font-display text-white/95">12</p>
                <p className="text-xs font-semibold text-indigo-200/70 uppercase tracking-wider">Weeks</p>
              </div>
              <div className="text-center px-3 sm:px-4 border-r border-white/10">
                <p className="text-2xl font-extrabold font-display text-white/95">48+</p>
                <p className="text-xs font-semibold text-indigo-200/70 uppercase tracking-wider">Lectures</p>
              </div>
              <div className="text-center px-3 sm:px-4">
                <p className="text-2xl font-extrabold font-display text-white/95">100%</p>
                <p className="text-xs font-semibold text-indigo-200/70 uppercase tracking-wider">Internship Ready</p>
              </div>
            </div>
          </div>

          {/* Navigation tabs — inside the hero */}
          <nav
            className="relative flex items-center gap-1 overflow-x-auto scrollbar-thin px-3 sm:px-4 py-2.5 border-t border-white/10 bg-black/20"
            aria-label="Main sections"
          >
            <button onClick={() => setActiveTab("handbook")} className={tabClass("handbook")}>
              <BookOpen size={14} />
              Curriculum Handbook
            </button>
            <button onClick={() => setActiveTab("tutor")} className={tabClass("tutor")}>
              <Sparkles size={14} />
              AI Study Partner
            </button>
            <button onClick={() => setActiveTab("career")} className={tabClass("career")}>
              <Briefcase size={14} />
              Career Hub
            </button>
            <button onClick={() => setActiveTab("cheatsheets")} className={tabClass("cheatsheets")}>
              <Terminal size={14} />
              Cheat Sheets & Prompts
            </button>
            <button onClick={() => setActiveTab("quiz")} className={tabClass("quiz")}>
              <Award size={14} />
              Knowledge Check Quiz
            </button>
          </nav>
        </div>

        {/* Dynamic Panel Content Rendering */}
        <section className="min-h-[500px] min-w-0" id="active-panel-section">
          {activeTab === "handbook" && (
            <ManualViewer
              onSelectTutor={() => setActiveTab("tutor")}
              onSelectQuiz={() => setActiveTab("quiz")}
            />
          )}

          {activeTab === "tutor" && <AITutor />}

          {activeTab === "career" && <CareerCenter />}

          {activeTab === "cheatsheets" && <CheatSheetViewer />}

          {activeTab === "quiz" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 min-w-0">
              {/* Selectors Sidebar */}
              <div className="lg:col-span-1 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-xs flex flex-col gap-1 max-h-[500px] overflow-y-auto scrollbar-thin">
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 px-1">Select Quiz Week</p>
                {curriculumData.map((week) => (
                  <button
                    key={week.weekNumber}
                    onClick={() => setCurrentWeek(week.weekNumber)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold flex items-center justify-between transition ${
                      currentWeek === week.weekNumber
                        ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <span className="truncate">Week {week.weekNumber} Quiz</span>
                    <span className="text-xs px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded font-mono">
                      W{week.weekNumber}
                    </span>
                  </button>
                ))}
              </div>

              {/* Quiz Engine Component */}
              <div className="lg:col-span-3">
                <InteractiveQuiz
                  questions={activeWeekData.weeklyQuiz}
                  weekNumber={currentWeek}
                />
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Simplified humble footer */}
      <footer className="mt-6 pt-5 pb-[max(7rem,calc(2.5rem+env(safe-area-inset-bottom,0px)))] sm:py-5 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shrink-0">
        <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-5 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-col gap-1 text-center md:text-left min-w-0 w-full">
            <p className="text-sm text-zinc-400 font-medium">
              Syllabus Blueprint & Code Materials
            </p>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Developed by{" "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Rahul Mijar</span>
            </p>
            <p className="text-sm text-zinc-500 flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1">
              <a
                href="mailto:rahulmijar0243@gmail.com"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2 break-all"
              >
                rahulmijar0243@gmail.com
              </a>
              <span className="hidden sm:inline text-zinc-300 dark:text-zinc-600" aria-hidden="true">
                •
              </span>
              <a
                href="https://www.linkedin.com/in/rahul-mijar-017b8325b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2"
              >
                LinkedIn Profile
              </a>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-mono text-zinc-400 shrink-0">
            <span>Ver. 1.0.0</span>
            <span>All Rights Reserved 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
