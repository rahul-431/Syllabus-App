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

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans transition-colors duration-200" id="applet-main-canvas">
      {/* Top Header Navigation Rail */}
      <header className="sticky top-0 z-50 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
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
            <h1 className="text-sm font-extrabold tracking-tight text-zinc-900 dark:text-white font-display flex items-center gap-1.5">
              <span className="bg-linear-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Frontend Development with AI
              </span>
            </h1>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold transition-all duration-300">
              {MOTTOS[mottoIdx]}
            </p>
          </div>
        </div>

        {/* Live system metadata & Actions */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Local date & time */}
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/50 px-2.5 py-1 rounded-lg">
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
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Banner Announcement */}
        <div className="bg-indigo-600 dark:bg-indigo-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-500/35 text-[10px] font-bold rounded-full uppercase tracking-wider">
              <Sparkles size={10} />
              Interactive Bootcamp Experience
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-display">
              Welcome to the Modern Frontend Syllabus!
            </h2>
            <p className="text-xs text-indigo-100 leading-relaxed font-medium">
              Explore the 12-week blueprint curriculum, test your retention with real-time graded quizzes, and ask questions directly to our AI technical tutor.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 w-full md:w-auto justify-around sm:justify-start">
            <div className="text-center px-4 border-r border-white/10">
              <p className="text-2xl font-extrabold font-display">12</p>
              <p className="text-[9px] font-bold text-indigo-200 uppercase tracking-wider">Weeks</p>
            </div>
            <div className="text-center px-4 border-r border-white/10">
              <p className="text-2xl font-extrabold font-display">48+</p>
              <p className="text-[9px] font-bold text-indigo-200 uppercase tracking-wider">Lectures</p>
            </div>
            <div className="text-center px-4">
              <p className="text-2xl font-extrabold font-display">100%</p>
              <p className="text-[9px] font-bold text-indigo-200 uppercase tracking-wider">Internship Ready</p>
            </div>
          </div>
        </div>

        {/* Dynamic Category Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto scrollbar-thin pb-1.5 border-b border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab("handbook")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === "handbook"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40"
            }`}
          >
            <BookOpen size={14} />
            Curriculum Handbook
          </button>

          <button
            onClick={() => setActiveTab("tutor")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === "tutor"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40"
            }`}
          >
            <Sparkles size={14} />
            AI Study Partner
          </button>

          <button
            onClick={() => setActiveTab("career")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === "career"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40"
            }`}
          >
            <Briefcase size={14} />
            Career Hub
          </button>

          <button
            onClick={() => setActiveTab("cheatsheets")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === "cheatsheets"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40"
            }`}
          >
            <Terminal size={14} />
            Cheat Sheets & Prompts
          </button>

          <button
            onClick={() => setActiveTab("quiz")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === "quiz"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40"
            }`}
          >
            <Award size={14} />
            Knowledge Check Quiz
          </button>
        </nav>

        {/* Dynamic Panel Content Rendering */}
        <section className="min-h-[500px]" id="active-panel-section">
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
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Selectors Sidebar */}
              <div className="lg:col-span-1 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-xs flex flex-col gap-1 max-h-[360px] overflow-y-auto scrollbar-thin">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 px-1">Select Quiz Week</p>
                {curriculumData.map((week) => (
                  <button
                    key={week.weekNumber}
                    onClick={() => setCurrentWeek(week.weekNumber)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
                      currentWeek === week.weekNumber
                        ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <span className="truncate">Week {week.weekNumber} Quiz</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded font-mono">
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
      <footer className="mt-12 py-8 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <p className="text-xs text-zinc-400 font-medium">
              Syllabus Blueprint & Code Materials
            </p>
            <p className="text-xs text-zinc-500">
              Developed by <span className="font-semibold text-zinc-700 dark:text-zinc-300">Rahul Mijar</span> •{" "}
              <a href="mailto:rahulmijar0243@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2">
                rahulmijar0243@gmail.com
              </a>{" "}
              •{" "}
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
          <div className="flex gap-4 text-xs font-mono text-zinc-400">
            <span>Ver. 1.0.0</span>
            <span>All Rights Reserved 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
