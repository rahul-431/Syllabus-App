import type { CheatSheet } from "../types";

export const cheatSheetsData: CheatSheet[] = [
  {
    id: "shortcuts",
    title: "Essential Developer Keyboard Shortcuts",
    category: "VS Code",
    items: [
      { key: "Cmd/Ctrl + P", value: "Quick Open", description: "Search and open any file in your project directory instantly." },
      { key: "Cmd/Ctrl + Shift + P", value: "Command Palette", description: "Access all available editor commands and configurations." },
      { key: "Option/Alt + Up/Down", value: "Move Line", description: "Move the current line or selection up or down in the file." },
      { key: "Option/Alt + Shift + Up/Down", value: "Copy Line", description: "Copy the current line or selection up or down." },
      { key: "Cmd/Ctrl + D", value: "Select Next Occurrence", description: "Select the next occurrence of the current selection for multi-cursor editing." },
      { key: "Cmd/Ctrl + Shift + L", value: "Select All Occurrences", description: "Select all occurrences of the current selection for multi-cursor editing." },
      { key: "Cmd/Ctrl + /", value: "Toggle Comment", description: "Comment out or uncomment the current line or selection." },
      { key: "Cmd/Ctrl + B", value: "Toggle Sidebar", description: "Hide or show the primary editor sidebar layout." }
    ]
  },
  {
    id: "extensions",
    title: "VS Code Extensions for Frontend Engineers",
    category: "VS Code",
    items: [
      { key: "Prettier - Code Formatter", value: "Code Formatting", description: "Enforces consistent code formatting rules across HTML, CSS, JavaScript, and TypeScript." },
      { key: "ESLint", value: "Static Code Analysis", description: "Identifies and flags code quality issues, bugs, and styling problems in real-time." },
      { key: "Tailwind CSS IntelliSense", value: "Autocomplete & Hover Utilities", description: "Provides autocomplete, syntax highlighting, and hover details for Tailwind CSS classes." },
      { key: "GitLens", value: "Advanced Git Integration", description: "Visualizes Git history, code authorship, and branch changes inside your editor." },
      { key: "Console Ninja", value: "Real-time console logging", description: "Displays console.log outputs and errors inline next to your code." },
      { key: "Axe Accessibility Linter", value: "A11Y Linter", description: "Identifies and flags accessibility violations in your HTML and JSX code." }
    ]
  },
  {
    id: "javascript",
    title: "Modern JavaScript (ES6+) Reference",
    category: "Languages",
    items: [
      { key: "const & let", value: "Block-Scoped Variables", description: "Use 'const' for variables that shouldn't be reassigned, and 'let' for mutable variables. Avoid 'var'." },
      { key: "Arrow Functions", value: "const fn = () => {}", description: "Provides a concise syntax and inherits 'this' lexically from its outer scope." },
      { key: "Destructuring", value: "const { name } = user;", description: "Unpacks properties from objects or values from arrays into distinct variables." },
      { key: "Spread Operator", value: "const clone = { ...obj };", description: "Copies properties from objects or items from arrays into new structures (shallow copy)." },
      { key: "Template Literals", value: "`Hello, ${name}!`", description: "Enables string interpolation and multi-line strings using backticks." },
      { key: "Promise Chains", value: "fetch().then(r => r.json())", description: "Handles asynchronous operations, representing values that resolve or reject in the future." },
      { key: "Async / Await", value: "const data = await fetch();", description: "Syntactic sugar that allows writing asynchronous code in a clean, synchronous style." }
    ]
  },
  {
    id: "react",
    title: "React Core Hooks Cheat Sheet",
    category: "Frameworks",
    items: [
      { key: "useState", value: "const [state, setState] = useState(init);", description: "Declares and manages local, reactive state variables inside functional components." },
      { key: "useEffect", value: "useEffect(() => { ... }, [deps]);", description: "Synchronizes components with external systems (handles side effects like API requests, subscriptions)." },
      { key: "useMemo", value: "const cached = useMemo(() => fn(), [deps]);", description: "Caches the result of an expensive calculation, recalculating only when dependencies change." },
      { key: "useCallback", value: "const memoized = useCallback(() => fn(), [deps]);", description: "Caches the function reference itself, preventing unnecessary re-renders of child components." },
      { key: "useRef", value: "const inputRef = useRef(null);", description: "Creates a persistent reference that does not trigger a re-render when its value changes (useful for direct DOM access)." },
      { key: "useContext", value: "const value = useContext(MyContext);", description: "Consumes global state values from a React Context provider without prop-drilling." }
    ]
  },
  {
    id: "git",
    title: "Professional Git & Collaboration Sheet",
    category: "Collaboration",
    items: [
      { key: "git checkout -b <name>", value: "Create Feature Branch", description: "Creates and switches to a new feature branch to isolate your changes." },
      { key: "git commit -m '<msg>'", value: "Record Local Commits", description: "Commits your staged changes to your local repository with a clear message." },
      { key: "git pull origin <branch>", value: "Fetch and Integrate Upstream", description: "Fetches changes from the remote repository and merges them into your active branch." },
      { key: "git rebase <target>", value: "Flatten History", description: "Reapplies commits on top of another base branch, rewriting history to be flat and linear." },
      { key: "git status", value: "Inspect Work Status", description: "Displays tracked/untracked modified files in your working directory." },
      { key: "git stash", value: "Save Draft Temporarily", description: "Saves local changes to a draft stack, reverting the directory to match the clean HEAD commit." }
    ]
  },
  {
    id: "prompt",
    title: "AI Prompt Engineering for Frontend Devs",
    category: "AI engineering",
    items: [
      { key: "Role Persona", value: "'Act as a Staff Frontend Engineer...'", description: "Gives the model a clear context, resulting in higher-quality and more robust code designs." },
      { key: "Constraint Guards", value: "'Do not use external libraries...'", description: "Restricts responses to prevent unnecessary dependencies or deprecated syntax." },
      { key: "Format Output", value: "'Output only the requested code...'", description: "Filters out general conversational responses, making the code easy to copy." },
      { key: "Step-by-Step", value: "'First outline your plan, then...'", description: "Encourages the model to reason through complex problems before writing code." }
    ]
  },
  {
    id: "deployment",
    title: "Vercel & Production Deploy Checklist",
    category: "Deployment",
    items: [
      { key: "Strict Build Check", value: "Run 'npm run build' locally", description: "Confirms that there are no TypeScript compile errors or bundling warnings before pushing changes." },
      { key: "Environment Keys", value: "Verify hosting secrets dashboard", description: "Ensures all required API keys are configured correctly in your hosting provider's secrets panel." },
      { key: "Responsive Audit", value: "Run Chrome DevTools mobile check", description: "Verifies that your application layouts are fully responsive and readable on mobile screens." },
      { key: "Accessibility Test", value: "Run Axe linter & WAVE tests", description: "Checks your pages for color contrast issues, labeling errors, and focus states." },
      { key: "Lighthouse Audit", value: "Verify PageSpeed & performance metrics", description: "Verifies core performance indicators, asset compression, and lazy-loading optimizations." }
    ]
  }
];
export const capstoneOptions = [
  {
    id: "ai_resume",
    title: "AI Resume Builder",
    description: "Build an AI-powered resume builder that helps developers create, format, and optimize their resumes for ATS systems.",
    features: ["ATS layout builder", "AI resume optimizer", "PDF exporter", "Technical keyword suggestions", "Tailored cover letter generator"],
    tech: ["Next.js", "Zustand", "Tailwind CSS", "Zod", "Server-Side Gemini API"]
  },
  {
    id: "ai_job_portal",
    title: "AI Job Portal",
    description: "Develop a modern job board that uses AI to analyze resume keywords and match applicants with relevant job listings.",
    features: ["OAuth login and profile builder", "ATS keyword scanner", "Job matching recommendation engine", "Application tracking pipeline", "AI interview prep coach"],
    tech: ["Next.js", "TanStack Query", "Zustand", "Zod", "Server-Side Gemini API"]
  },
  {
    id: "ai_lms",
    title: "AI Learning Management System",
    description: "Create an interactive learning platform that uses AI to generate personalized study plans, quizzes, and learning materials.",
    features: ["Syllabus planner", "AI quiz generator with immediate feedback", "Interactive flashcard study tool", "Learning analytics dashboard", "Interactive code sandbox"],
    tech: ["React + Vite", "Zustand", "Tailwind CSS", "React Hook Form", "Server-Side Gemini API"]
  },
  {
    id: "hotel_booking",
    title: "Hotel Booking & Travel Planner",
    description: "Build a travel planner and booking engine that uses AI to create custom itineraries and recommend stays based on user preferences.",
    features: ["Search and filtering controls", "Custom itinerary planner with map markers", "Review sentiment analyzer", "Booking calendar", "Dynamic pricing charts"],
    tech: ["React + Vite", "Zustand", "Tailwind CSS", "TanStack Query", "Recharts"]
  }
];
