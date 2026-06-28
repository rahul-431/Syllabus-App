import type { WeeklyData } from "../types";

export const curriculumData: WeeklyData[] = [
  {
    weekNumber: 1,
    title: "Internet Fundamentals & Semantic HTML",
    objective: "Understand how the web works and write responsive, accessible, SEO-optimized Semantic HTML structures.",
    overview: "This week establishes the critical foundations of web technology. Students learn how networks transmit information, how browsers render files, and how to write industry-standard Semantic HTML with an emphasis on accessibility (a11y) and search engine optimization (SEO).",
    theory: [
      {
        sectionTitle: "1.1 How the Web Works (DNS, HTTP/S, Client-Server)",
        content: `Every web interaction starts with a client (usually a browser) making a request to a server. 
- **DNS (Domain Name System)**: Resolves human-readable hostnames (like google.com) into IP addresses (like 142.250.190.46).
- **HTTP/HTTPS**: Hypertext Transfer Protocol (Secure) is the communication standard. HTTPS encrypts payload transactions using TLS/SSL certificates, preventing man-in-the-middle attacks.
- **Client-Server Architecture**: The browser requests static assets or data, and the backend server replies with status codes (e.g., 200 OK, 404 Not Found, 500 Internal Server Error).`
      },
      {
        sectionTitle: "1.2 Web Rendering: Critical Rendering Path (CRP)",
        content: `Understanding how the browser renders HTML is crucial for performance optimization:
1. **DOM Tree**: The browser parses HTML markup to construct the Document Object Model.
2. **CSSOM Tree**: The browser parses CSS stylesheets to build the CSS Object Model.
3. **Render Tree**: Combining DOM and CSSOM to represent visible elements.
4. **Layout**: Calculating the geometric position and size of each node.
5. **Paint**: Filling in pixels on the screen (colors, borders, images).`
      },
      {
        sectionTitle: "1.3 Semantic HTML, Accessibility, and Modern Forms",
        content: `Writing semantic tags (<header>, <nav>, <main>, <article>, <section>, <footer>) is mandatory for:
1. **SEO**: Crawlers index meaningful tag structures more efficiently.
2. **Accessibility**: Screen readers utilize semantic landmarks to navigate.
3. **Forms**: Utilizing correct input types, <label htmlFor=\"...\">, aria-describedby, and proper validations ensures accessibility.`,
        codeSnippet: {
          language: "html",
          code: `<!-- Accessible Form Template -->
<form id="contact-form" class="space-y-4">
  <div>
    <label for="username" class="block text-sm font-medium">Full Name</label>
    <input type="text" id="username" name="username" required aria-required="true"
           placeholder="John Doe" class="w-full px-3 py-2 border rounded-md" />
  </div>
  <div>
    <label for="email" class="block text-sm font-medium">Email Address</label>
    <input type="email" id="email" name="email" required placeholder="john@example.com"
           class="w-full px-3 py-2 border rounded-md" />
  </div>
  <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
</form>`
        }
      },
      {
        sectionTitle: "1.4 Modern AI Developer Tools (Google AI Studio, Claude, Cursor, Windsurf)",
        content: `Frontend engineering has shifted from manual syntax typing to high-level system architectural specification using AI tools:
- **Google AI Studio**: Web-based playground for direct exploration of Gemini models, system instructions, and fast prompt prototyping.
- **Claude & Cursor**: An AI-first IDE that indexes your local workspace context natively to power code autocomplete, multi-file modifications, and refactoring.
- **Windsurf**: Employs an agentic workflow where AI agents autonomously analyze workspace directories, edit code blocks, and check linter and compile outputs.
- **AI Smart Usage**: Feed precise compiler error logs, declare static types early, and isolate components to keep LLM context clean.`
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Internet Infrastructure", details: "DNS lookup, client-server handshake, HTTP/S protocols, and request/response structure." },
      { day: "Tuesday", topic: "Browser CRP & Rendering", details: "How browsers parse HTML/CSS, paint cycles, reflow vs. repaint, and performance basics." },
      { day: "Wednesday", topic: "Semantic Markup & SEO", details: "Semantic elements vs division spam, structured data, meta titles, and description tags." },
      { day: "Thursday", topic: "A11Y Standards & Forms", details: "W3C WCAG guidelines, screen readers, semantic form controls, and aria-attributes." },
      { day: "Friday", topic: "Advanced HTML5 APIs", details: "Introduction to HTML5 Web Storage (localStorage, sessionStorage), audio, and video elements." },
      { day: "Saturday", topic: "AI Coding Assistant Setup & Prompt Engineering", details: "Setting up Google AI Studio, Claude, Cursor, and Windsurf free versions. Designing context-rich system prompts and structured code requirements." },
      { day: "Sunday", topic: "Smart AI Debugging & Collaboration", details: "How to use AI models smartly for error diagnostic stacks, automated test mockups, and keeping secret environment variables secure." }
    ],
    handsOnLab: {
      title: "Building an Accessible Enrollment Application",
      steps: [
        "Create a strict Semantic HTML index file.",
        "Add a multi-section form capturing name, contact, bootcamp interest, and resume upload.",
        "Integrate proper label bindings, ARIA roles, and keyboard focus rings.",
        "Verify standard accessibility validation using the Axe DevTools browser extension."
      ]
    },
    assignments: [
      "Assignment 1.1: Complete a DNS client-server architecture diagram explaining the 8 steps of a DNS lookup.",
      "Assignment 1.2: Build a tabular student registry table with clean semantic header structures, proper row-group tags (thead, tbody, tfoot), and column spanning."
    ],
    codingExercises: [
      {
        title: "Semantic Structure Refactoring",
        description: "Convert div-heavy structures into clean HTML5 Semantic landmarks.",
        startingCode: `<div class="header">
  <div class="logo">Bootcamp</div>
  <div class="navigation">
    <a href="#">Home</a>
    <a href="#">Curriculum</a>
  </div>
</div>
<div class="content">
  <div class="main-article">
    <h1>Learn Frontend</h1>
    <p>AI-assisted frontend engineering is the future.</p>
  </div>
</div>`,
        solution: `<header>
  <div class="logo">Bootcamp</div>
  <nav aria-label="Main Navigation">
    <a href="#">Home</a>
    <a href="#">Curriculum</a>
  </nav>
</header>
<main>
  <article>
    <h1>Learn Frontend</h1>
    <p>AI-assisted frontend engineering is the future.</p>
  </article>
</main>`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain what happens when you type a URL into the browser address bar.",
        answer: "The browser parses the protocol (HTTP/S), retrieves the IP address using DNS lookup, opens a TCP socket connection, performs TLS handshake, submits an HTTP GET request, receives the HTTP response, and parses the HTML to create DOM, CSSOM, Render tree, computes layout, and paints pixels."
      },
      {
        question: "What is the difference between reflow and repaint?",
        answer: "Reflow (Layout) is the process of calculating positions and dimensions of all elements in the viewport. Repaint is painting pixels on screens for styling changes (like color or opacity) without affecting dimensions. Reflow is significantly more computationally expensive."
      }
    ],
    aiPrompts: [
      {
        tool: "ChatGPT",
        prompt: "Review the following HTML form code for Web Content Accessibility Guidelines (WCAG) 2.1 AA compliance and suggest missing aria tags or layout adjustments: [Insert HTML]",
        purpose: "Perform automatic accessibility audits on UI mockups."
      }
    ],
    resources: [
      { title: "MDN Web Docs - HTML Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML", type: "Documentation" },
      { title: "Web.dev - Core Web Vitals Guide", url: "https://web.dev/vitals/", type: "Blog" }
    ],
    miniProject: {
      title: "Accessible Restaurant Booking Landing Page",
      description: "Design a lightweight, semantic page containing detailed menus, navigation landmarks, opening hours, and reservation form.",
      requirements: [
        "100% semantic tags (no unneeded nested divs).",
        "Form with date-picker, customer volume input, and accessibility landmarks.",
        "Zero accessibility errors reported by WAVE or Axe tools."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which of the following describes the purpose of DNS?",
        options: [
          "To secure websites using cryptographic keys.",
          "To translate human-readable domain names into numerical IP addresses.",
          "To render HTML elements as interactive objects on screen.",
          "To route data packets directly across local area network cables."
        ],
        correctAnswer: 1,
        explanation: "DNS acts as the phonebook of the internet, resolving readable hostnames (like example.com) to IP addresses."
      },
      {
        id: 2,
        question: "Which tag is considered semantic and should be used to enclose self-contained informational content?",
        options: [
          "<div>",
          "<span>",
          "<article>",
          "<section>"
        ],
        correctAnswer: 2,
        explanation: "The <article> element is a semantic landmark representing fully self-contained, reusable, or independent content."
      },
      {
        id: 3,
        question: "Which of the following describes the difference between Google AI Studio and Cursor?",
        options: [
          "Google AI Studio is a local desktop application, while Cursor is a web-only playground.",
          "Google AI Studio provides direct web-based model exploration and developer API testing, while Cursor is an AI-first IDE that integrates model context with your local codebase.",
          "Google AI Studio is designed only for image models, while Cursor is designed only for styling databases.",
          "There is no difference; they are alternative names for the same software."
        ],
        correctAnswer: 1,
        explanation: "Google AI Studio is a fast, web-based prototyping environment for testing prompts and developer models directly. Cursor is a fork of VS Code designed to integrate LLMs natively with your project context."
      },
      {
        id: 4,
        question: "What is the primary benefit of utilizing agentic software editors like Windsurf?",
        options: [
          "They completely replace the need for writing HTML elements.",
          "They can autonomously read, write, edit, and compile code within your workspace based on natural language instructions.",
          "They encrypt all personal data using blockchain security.",
          "They automatically deploy all websites to physical servers."
        ],
        correctAnswer: 1,
        explanation: "Windsurf is an agentic IDE that uses AI agents to understand the filesystem, edit code across files, and compile/lint the app to make iterative developments autonomously."
      },
      {
        id: 5,
        question: "How does the browser's Critical Rendering Path (CRP) process code?",
        options: [
          "CSSOM Tree is built after the web server compiles the JavaScript code.",
          "HTML is parsed to build the DOM, CSS is parsed to build the CSSOM, both combine to form the Render Tree, followed by Layout and Paint.",
          "Paint is calculated before the DOM Tree is created to ensure high-speed visual output.",
          "Layout determines the color scheme of borders without calculating node positions."
        ],
        correctAnswer: 1,
        explanation: "The CRP follows a strict path: Parse HTML to DOM -> Parse CSS to CSSOM -> Combine into Render Tree -> Layout geometry -> Paint pixels."
      }
    ]
  },
  {
    weekNumber: 2,
    title: "Advanced CSS & Modern Tailwind CSS",
    objective: "Master CSS Flexbox, Grid, Responsive Design, and rapid utility-first UI construction using Tailwind CSS.",
    overview: "This week shifts focus to visual presentation. Students master layout logic (Flexbox, Grid), media queries, transitions, and then elevate their speed using Tailwind CSS utility styles, dynamic custom themes, and dark-mode configurations.",
    theory: [
      {
        sectionTitle: "2.1 The CSS Box Model and Layout Engines",
        content: `Every element is represented as a rectangular box.
- **Content**: The inner text or graphics.
- **Padding**: Transparent spacing inside the element borders.
- **Border**: Border stroke wrapped around padding.
- **Margin**: Transparent spacing outside element borders.
- **box-sizing: border-box**: Standardizes width calculations by including padding and border sizes inside the final computed width.`
      },
      {
        sectionTitle: "2.2 Flexbox vs. CSS Grid",
        content: `- **Flexbox (1-Dimensional)**: Best suited for distributing elements along a single row or column. Alignment, wrapping, and stretching are dynamically distributed.
- **CSS Grid (2-Dimensional)**: Excellent for absolute structure design with structured horizontal tracks and vertical columns, item spanning, and explicit placement.`
      },
      {
        sectionTitle: "2.3 Rapid Styling with Tailwind CSS",
        content: `Tailwind is a utility-first CSS framework. Rather than custom-naming components, developer constructs interfaces in place:
- **Responsive prefixes**: \`sm:\`, \`md:\`, \`lg:\`, \`xl:\` align cleanly to screen breakpoints.
- **Dark Mode**: Applying the class-based \`dark:\` modifier targets elements when dark preferences are set.`,
        codeSnippet: {
          language: "html",
          code: `<!-- Tailwind Component: Card Design with Responsive Grid & Dark Mode -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
  <div class="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm transition hover:shadow-md">
    <span class="inline-block px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full">New Course</span>
    <h3 class="mt-4 text-lg font-bold text-zinc-900 dark:text-white">Advanced React and Next.js</h3>
    <p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Master routing, metadata, server actions, and deep performance tuning.</p>
    <button class="mt-4 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg transition-colors">Start Learning</button>
  </div>
</div>`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "The Box Model & Selectors", details: "Specificity calculation, cascade rules, border-box sizing, margin collapsing, and pseudo-elements." },
      { day: "Tuesday", topic: "Flexbox Mastery", details: "Main axis vs cross axis, justify-content, align-items, flex-grow, shrink, and wrap configurations." },
      { day: "Wednesday", topic: "CSS Grid Deep Dive", details: "Grid template areas, column/row spanning, auto-fit vs auto-fill, place-items, and grid alignment." },
      { day: "Thursday", topic: "Responsive CSS & Animations", details: "Mobile-first CSS strategies, custom break-points, transform, transitions, keyframe animations." },
      { day: "Friday", topic: "Tailwind CSS & Dark Theme", details: "Tailwind integration, CLI commands, custom configurations, dark mode selectors, and production builds." }
    ],
    handsOnLab: {
      title: "Building a Responsive Dashboard Layout",
      steps: [
        "Create a layout featuring left navigation drawer, header rail, and central bento box contents.",
        "Ensure navigation collapsible on mobile viewports using pure CSS or Tailwind grid states.",
        "Implement seamless dark theme colors swapping on toggling the HTML container class."
      ]
    },
    assignments: [
      "Assignment 2.1: Write a custom pure-CSS responsive flex matrix supporting 1-column on mobile, 2-column on tablet, and 4-column on desktop grids.",
      "Assignment 2.2: Compile an interactive keyframe stylesheet animating a loading spinner and sliding sidebar menus."
    ],
    codingExercises: [
      {
        title: "Bento Grid Blueprint",
        description: "Translate grid specifications into a Tailwind CSS layout structure.",
        startingCode: `<div class="block">
  <div class="box">Item 1 (Stretches 2 cols)</div>
  <div class="box">Item 2</div>
  <div class="box">Item 3</div>
</div>`,
        solution: `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
  <div class="md:col-span-2 p-4 bg-zinc-100 rounded">Item 1</div>
  <div class="p-4 bg-zinc-100 rounded">Item 2</div>
  <div class="p-4 bg-zinc-100 rounded">Item 3</div>
</div>`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain CSS Selector Specificity and how it is calculated.",
        answer: "Specificity is represented by a four-part score (0,0,0,0): inline styles contribute (1,0,0,0), ID selectors (0,1,0,0), class/attributes/pseudo-classes (0,0,1,0), and element/pseudo-element selectors (0,0,0,1). Higher specificity scores overwrite lower scores regardless of cascade order."
      },
      {
        question: "What is the difference between auto-fit and auto-fill in grid layouts?",
        answer: "Both distribute columns dynamically. However, when grid items are fewer than the available column slots, auto-fill creates empty columns, preserving track sizes, whereas auto-fit collapses any empty columns, stretching the existing items to fill the entire remaining horizontal width."
      }
    ],
    aiPrompts: [
      {
        tool: "Claude",
        prompt: "Generate a custom utility-first Tailwind CSS theme config and associated layouts matching a sleek neo-brutalist tech aesthetic, with precise contrasting shadows and neon accent colors.",
        purpose: "Rapidly draft premium visual UI layout styles."
      }
    ],
    resources: [
      { title: "Tailwind CSS Documentation", url: "https://tailwindcss.com/docs", type: "Documentation" },
      { title: "CSS-Tricks - A Complete Guide to Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", type: "Blog" }
    ],
    miniProject: {
      title: "Interactive Restaurant Landing Page with Custom Themes",
      description: "Produce a modern, high-conversion, responsive single-page visual menu and bookings landing page styled with custom Tailwind themes.",
      requirements: [
        "Modern grid display representing gourmet menu dishes with elegant images.",
        "Interactive dark mode selector with smooth color transition states.",
        "Mobile hamburger menu system rendering responsively."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "What does the style property box-sizing: border-box do?",
        options: [
          "Adds custom outer spacing around the border boundaries.",
          "Forces elements to match the viewport dimensions absolutely.",
          "Includes padding and border sizes inside the explicit width and height constraints.",
          "Collapses adjacent vertical element margins together automatically."
        ],
        correctAnswer: 2,
        explanation: "border-box ensures that explicit width and height apply to the entire visible box including padding and borders, avoiding dimension bloated layouts."
      },
      {
        id: 2,
        question: "In Flexbox, which property is used to align items along the main-axis?",
        options: [
          "align-items",
          "justify-content",
          "align-content",
          "flex-direction"
        ],
        correctAnswer: 1,
        explanation: "justify-content aligns elements along the main axis, while align-items aligns them along the cross axis."
      },
      {
        id: 3,
        question: "What is the main benefit of using a utility-first CSS framework like Tailwind CSS?",
        options: [
          "It compiles style classes into external SQL databases.",
          "It lets you design responsive layouts quickly by applying pre-defined utility classes directly to HTML elements.",
          "It prevents screen readers from understanding semantic tag structures.",
          "It forces the website to load only in dark mode."
        ],
        correctAnswer: 1,
        explanation: "Tailwind CSS provides low-level utility classes that allow you to style elements directly in your markup, speeding up construction and keeping CSS bundles small."
      },
      {
        id: 4,
        question: "Which Tailwind responsive prefix should be used to apply styles starting at medium screen sizes (768px and up)?",
        options: [
          "sm:",
          "md:",
          "lg:",
          "xl:"
        ],
        correctAnswer: 1,
        explanation: "Tailwind is mobile-first. The `md:` prefix applies styles starting at 768px width and larger screen sizes."
      },
      {
        id: 5,
        question: "How does Tailwind CSS handle dark mode styling out of the box?",
        options: [
          "By using the 'dark:' prefix class, which is triggered when a dark class is present on the html/body element or via media queries.",
          "By automatically inverting all hex colors used in standard stylesheets.",
          "By disabling CSS Grid layout calculations.",
          "By forcing users to download custom browser plugins."
        ],
        correctAnswer: 0,
        explanation: "Tailwind's `dark:` modifier applies classes only when dark mode is active (e.g. `dark:bg-zinc-950`)."
      }
    ]
  },
  {
    weekNumber: 3,
    title: "JavaScript Essentials & DOM Interactions",
    objective: "Master core programming concepts, ES6+ features, DOM manipulation, asynchronous programming, and data fetching.",
    overview: "This week empowers student pages with computational intelligence. Moving from variables and functions to scope closures, promises, async/await, and fetching remote data streams, students learn to design dynamic client-side applications.",
    theory: [
      {
        sectionTitle: "3.1 JavaScript Engine Fundamentals (Execution Context, Scopes)",
        content: `JS runs inside an engine (like V8) using:
- **Execution Context**: Holds variables, parameters, and function calls. Evaluated in two stages: creation phase (allocates memory, variable hoisting) and execution phase (running code).
- **Scope & Scope Chain**: Lexical scoping means functions reference the scope they were created in. If a variable is not found locally, the engine traverses up the scope chain.
- **Closures**: An inner function retains references to its outer scope variables even after the outer function has finished executing.`
      },
      {
        sectionTitle: "3.2 Asynchronous JavaScript: Promises & Async/Await",
        content: `Because JS is single-threaded, it utilizes an asynchronous event loop:
- **Promises**: Represents a value that may be resolved (fulfilled) or rejected in the future.
- **Async/Await**: Syntactic sugar over Promises that reads like synchronous code, making asynchronous workflows clean and readable.`,
        codeSnippet: {
          language: "javascript",
          code: `// Fetching external data securely with Error Handling
async function fetchWeatherData(city) {
  const API_URL = \`https://api.weatherapi.com/v1/current.json?key=mockKey&q=\${city}\`;
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(\`Network error: \${response.status}\`);
    }
    const data = await response.json();
    return {
      temp: data.current.temp_c,
      condition: data.current.condition.text
    };
  } catch (error) {
    console.error("Fetch operation failed:", error);
    throw error;
  }
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "JS Core: Types & Scopes", details: "Variables (var/let/const), hoisting, type coercion, closure mechanics, and arrow functions." },
      { day: "Tuesday", topic: "Arrays & Objects Manipulation", details: "Map, filter, reduce, modern destructuring, rest/spread operators, and deep/shallow copies." },
      { day: "Wednesday", topic: "DOM Selection & Manipulation", details: "querySelector, creating/inserting elements, dynamic class list changes, and dataset attributes." },
      { day: "Thursday", topic: "Event Delegation & Handlers", details: "Event bubbling, capturing, preventDefault, stopPropagation, and efficient event delegation patterns." },
      { day: "Friday", topic: "Asynchronous JS & Fetch API", details: "Web APIs, callback queue, microtask queue, fetch requests, and comprehensive try/catch errors handling." }
    ],
    handsOnLab: {
      title: "Building an Interactive Task Manager",
      steps: [
        "Create an input field adding dynamic task chips on clicking append.",
        "Implement state tracking using an array of task objects.",
        "Use local storage mechanisms to persist tasks on reloading pages."
      ]
    },
    assignments: [
      "Assignment 3.1: Build an implementation of the map, filter, and reduce array utilities using pure JS for-loops.",
      "Assignment 3.2: Code a real-time keystroke searching engine with input debouncing to throttle console print cycles."
    ],
    codingExercises: [
      {
        title: "Array Filter and Reduce",
        description: "Given a list of student records, filter for scores above 80 and return the average score.",
        startingCode: `const students = [
  { name: "Alex", score: 75 },
  { name: "Bob", score: 85 },
  { name: "Charlie", score: 90 }
];

function calculateAverage(list) {
  // Write content
}`,
        solution: `const students = [
  { name: "Alex", score: 75 },
  { name: "Bob", score: 85 },
  { name: "Charlie", score: 90 }
];

function calculateAverage(list) {
  const highScores = list.filter(s => s.score > 80);
  if (highScores.length === 0) return 0;
  const total = highScores.reduce((sum, s) => sum + s.score, 0);
  return total / highScores.length;
}`
      }
    ],
    interviewQuestions: [
      {
        question: "What is event bubbling in JavaScript, and how do you stop it?",
        answer: "Event bubbling is a sequence where an event triggered on a target nested child element propagates upwards through its parent elements in the DOM tree. It can be stopped by calling the stopPropagation() method on the triggered event object."
      },
      {
        question: "Explain closures and name a practical use-case.",
        answer: "A closure occurs when an inner function remembers and accesses its outer function scope even after the outer function executes. Practical use cases include creating private object states, factory functions, or caching values in memorization utilities."
      }
    ],
    aiPrompts: [
      {
        tool: "Gemini",
        prompt: "Provide an elegant modern ES6+ functional code pattern resolving deep search traversals inside an object array representing directory structures.",
        purpose: "Rapidly master advanced functional programming designs."
      }
    ],
    resources: [
      { title: "JavaScript.info - Comprehensive Course", url: "https://javascript.info", type: "Tutorial" },
      { title: "MDN Web Docs - Asynchronous JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous", type: "Documentation" }
    ],
    miniProject: {
      title: "Real-time City Weather Dashboard",
      description: "Build an interactive dashboard fetching real-time weather metrics from an API (like OpenWeatherMap or JSON placeholders), displaying temperatures, weather icons, and historic searches dynamically.",
      requirements: [
        "Asynchronous retrieval using fetch & async/await with robust error banners.",
        "Interactive search layout displaying metrics dynamically without reloading pages.",
        "Store historical search records in client-side localStorage."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "What is the order of execution in the JavaScript Event Loop?",
        options: [
          "Callback Queue -> Microtask Queue -> Call Stack",
          "Call Stack -> Microtask Queue -> Callback Queue",
          "Microtask Queue -> Callback Queue -> Call Stack",
          "Call Stack -> Callback Queue -> Microtask Queue"
        ],
        correctAnswer: 1,
        explanation: "The event loop processes the active Call Stack first. Once the stack is empty, it flushes all tasks in the Microtask Queue (Promises), and then picks up the oldest item in the Callback Queue (macrotasks like setTimeout)."
      },
      {
        id: 2,
        question: "What is the key difference between let/const and var in JavaScript?",
        options: [
          "var has block scope, while let/const have function scope.",
          "let and const are block-scoped and prevent hoisting reference issues (temporal dead zone), whereas var is function-scoped.",
          "const variables can be redeclared and reassigned at any time.",
          "There is no functional difference; var is just a modern alias."
        ],
        correctAnswer: 1,
        explanation: "let and const are block-scoped, meaning they only exist within the curly braces they are defined in. They are also subject to the Temporal Dead Zone, preventing access before declaration."
      },
      {
        id: 3,
        question: "Which of the following correctly describes a closure in JavaScript?",
        options: [
          "A mechanism that automatically terminates infinite loops.",
          "A function that has access to its outer lexical scope even after the outer function has returned.",
          "An object that stores key-value pairs inside localStorage.",
          "A method to compress external JavaScript library files."
        ],
        correctAnswer: 1,
        explanation: "A closure gives an inner function access to the outer enclosing function's scope, persisting local variables in memory."
      },
      {
        id: 4,
        question: "What is the purpose of event.stopPropagation() in a browser event handler?",
        options: [
          "It completely terminates any network fetches running in the background.",
          "It prevents the event from bubbling up the DOM tree, stopping parent listeners from being triggered.",
          "It forces the page to reload instantly.",
          "It disables CSS hover animations for that element."
        ],
        correctAnswer: 1,
        explanation: "stopPropagation() stops the event from propagating further up (or down) the DOM tree to parent listeners."
      },
      {
        id: 5,
        question: "What does a JavaScript Promise in a 'pending' state mean?",
        options: [
          "The asynchronous operation succeeded and returned a value.",
          "The asynchronous operation failed with an error.",
          "The asynchronous operation has started but has not yet completed.",
          "The operation was cancelled by the garbage collector."
        ],
        correctAnswer: 2,
        explanation: "A Promise is 'pending' when the underlying asynchronous operation is still executing. It will transition to fulfilled or rejected once finished."
      }
    ]
  },
  {
    weekNumber: 4,
    title: "Version Control (Git/GitHub) & AI-Enhanced Workflows",
    objective: "Master professional git workflows, branching strategies, rebase operations, and AI prompt techniques.",
    overview: "This week prepares students to operate in professional teams. They master Git commits, branching structures, pull requests, resolving merge conflicts, and integrate advanced AI tooling workflows (ChatGPT, Cursor, Gemini) to code, refactor, test, and document rapidly.",
    theory: [
      {
        sectionTitle: "4.1 Advanced Git: Merging vs. Rebasing",
        content: `Team projects rely on structured history tracking:
- **Git Merge**: Combines branching structures by creating a special 'merge commit' at the integration point. This preserves the exact history and chronological branch paths.
- **Git Rebase**: Rewrites project history by taking all new commits on a branch and reapplying them directly on top of another branch. This results in a clean, linear commit history.`
      },
      {
        sectionTitle: "4.2 Professional Git Branching (Git Flow)",
        content: `A structured git flow defines how teams ship production-ready software:
- **main**: Holds absolute production-stable code.
- **develop**: Integration point for completed feature developments.
- **feature/***: Isolated work branches tracking individual tickets.
- **hotfix/***: Urgent production patching directly from main.`
      },
      {
        sectionTitle: "4.3 AI-Integrated Coding Workflows",
        content: `Using AI tools (Cursor, Copilot, ChatGPT) makes engineers up to 10x more productive:
1. **Refactoring**: Prompts that refine variable scopes, improve algorithmic complexity, or convert legacy ES5 structures.
2. **Auto-Documenting**: Asking models to generate standardized JSDoc formatting blocks.
3. **Test Generation**: Generating robust unit testing tables automatically.`,
        codeSnippet: {
          language: "markdown",
          code: `# Standard AI Prompt for Code Refactoring
"You are a Senior Staff Engineer. Refactor the following JavaScript function to:
1. Reduce cognitive complexity (remove nested loops/if statements).
2. Utilize performance-optimized ES6+ methods (e.g. Map lookup).
3. Ensure strict input boundary validation.
4. Provide JSDoc annotations.

Code to Refactor:
[Insert Code]"`,
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Git Basics & Local Repositories", details: "Commit best practices, staging configurations, git log tracking, and soft/hard resets." },
      { day: "Tuesday", topic: "Remote Teams: Merging vs Rebasing", details: "GitHub configuration, tracking upstream remotes, merge conflicts resolution, and rebase strategies." },
      { day: "Wednesday", topic: "Git Flow & Pull Requests", details: "Branching strategies, code review processes, pull request checklists, and release tagging." },
      { day: "Thursday", topic: "AI Prompting for Frontend Devs", details: "System prompt templates, Cursor keyboard shortcuts, AI debugging techniques, and test coverage generation." },
      { day: "Friday", topic: "AI-Assisted Code Refactoring", details: "Refactoring legacy codebases, generating standard documentation blocks, and modular code translation." }
    ],
    handsOnLab: {
      title: "Resolving Complex Merge Conflicts",
      steps: [
        "Initialize a repository and branch out conflicting code modifications to the same file lines.",
        "Perform a git merge, triggering conflict notifications.",
        "Resolve conflicts using VS Code interactive diff editors and submit clean branches."
      ]
    },
    assignments: [
      "Assignment 4.1: Submit a public GitHub repository link tracking feature branches merging into development lines.",
      "Assignment 4.2: Draft standard Markdown guidelines mapping out a cohesive PR Review checklist for developers."
    ],
    codingExercises: [
      {
        title: "AI-Guided Clean Refactoring",
        description: "Review a poorly formatted, deeply nested function and refactor into clean functional statements.",
        startingCode: `function getApproved(users) {
  var list = [];
  for (var i = 0; i < users.length; i++) {
    if (users[i] != null) {
      if (users[i].active == true) {
        if (users[i].score > 80) {
          list.push(users[i].name);
        }
      }
    }
  }
  return list;
}`,
        solution: `/**
 * Filters active high-scoring users.
 * @param {Array} users
 * @returns {Array<string>} Approved user names
 */
function getApproved(users) {
  return users
    .filter(user => user && user.active && user.score > 80)
    .map(user => user.name);
}`
      }
    ],
    interviewQuestions: [
      {
        question: "What is the difference between git rebase and git merge?",
        answer: "Git merge joins branches by introducing an extra merge commit, keeping structural history intact. Git rebase moves the base of the branch onto the destination branch, rewriting history to be flat and linear. Merge is non-destructive, whereas rebase rewrites Git commit history."
      },
      {
        question: "Explain what git stash does and when you should use it.",
        answer: "Git stash saves your local modifications (uncommitted changes) temporarily and reverts the working directory to match the clean HEAD commit. This is useful when you need to switch branches quickly to work on an urgent task without committing half-finished work."
      }
    ],
    aiPrompts: [
      {
        tool: "GitHub Copilot",
        prompt: "Generate 5 Jest unit tests covering edge cases, including null inputs, string boundaries, and empty arrays for this function: [Insert Function]",
        purpose: "Rapidly write unit tests during code development."
      }
    ],
    resources: [
      { title: "GitHub Docs - About Pull Requests", url: "https://docs.github.com/en/pull-requests", type: "Documentation" },
      { title: "Atlassian Git Tutorials", url: "https://www.atlassian.com/git", type: "Tutorial" }
    ],
    miniProject: {
      title: "Movie Searching Engine with AI Workflows",
      description: "Produce a modern semantic movie lookup application querying endpoints (like OMDB API or public mocks). Build using a strict team Git layout, resolving conflicts, and utilizing AI-generated documentation and test lists.",
      requirements: [
        "Git flow history featuring at least 3 feature branches merging into develop.",
        "Fully written JSDoc commenting blocks on functions.",
        "AI-generated suite of unit testing expectations."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which Git command is used to record changes in your local commit history?",
        options: [
          "git push",
          "git add",
          "git commit",
          "git checkout"
        ],
        correctAnswer: 2,
        explanation: "git commit records your staged changes to the local repository history. git add stages files, and git push transfers changes to remote servers."
      },
      {
        id: 2,
        question: "What is the primary difference between git merge and git rebase?",
        options: [
          "git merge is used only for remote servers; git rebase is only for local folders.",
          "git merge combines branches by creating a new merge commit, preserving historical branches, while git rebase moves the base of a branch to create a linear history.",
          "git rebase deletes all files in the current folder.",
          "git merge makes the files load faster on websites."
        ],
        correctAnswer: 1,
        explanation: "git merge creates an explicit merge commit linking branch histories, whereas git rebase rewrites linear commit logs directly on the parent branch."
      },
      {
        id: 3,
        question: "Which command would you use to temporarily save uncommitted changes so you can switch branches without committing?",
        options: [
          "git stash",
          "git clean",
          "git checkout -b",
          "git pull"
        ],
        correctAnswer: 0,
        explanation: "git stash saves dirty uncommitted states onto a temporary stack, returning your directory to a clean state."
      },
      {
        id: 4,
        question: "When writing git commit messages, what is a widely accepted industry best practice?",
        options: [
          "Use the imperative mood (e.g. 'Add search bar') and keep the first line under 50 characters.",
          "Write the longest possible paragraph detailing all changes.",
          "Use emojis only without any actual words.",
          "Commit all files using a single generic term like 'update'."
        ],
        correctAnswer: 0,
        explanation: "Using imperative mood matches git's default message structure (e.g., 'Merge branch...') and makes git logs scannable."
      },
      {
        id: 5,
        question: "What is the purpose of a Pull Request (PR) on GitHub?",
        options: [
          "To force users to download files from servers.",
          "To propose changes, conduct peer code reviews, run automated tests, and safely merge code into the main branch.",
          "To encrypt the local git credentials folder.",
          "To reset the commit history back to the initial state."
        ],
        correctAnswer: 1,
        explanation: "A PR opens a workspace on GitHub to safely review proposed diffs, discuss implementations, and run validation gates before integration."
      }
    ]
  },
  {
    weekNumber: 5,
    title: "React Fundamentals & JSX Structures",
    objective: "Understand React architecture, build components with JSX, pass values using Props, manage local State, and handle interactions.",
    overview: "This week students enter React's component-driven world. They explore the Virtual DOM, learn JSX syntax, build modular interfaces, pass data down as properties, handle user events, and manage local reactive states.",
    theory: [
      {
        sectionTitle: "5.1 React Architecture and the Virtual DOM",
        content: `Traditional DOM mutations are slow. React introduces:
- **Virtual DOM**: A lightweight, in-memory representation of the real DOM.
- **Diffing Algorithm**: When state changes, React compares the new Virtual DOM tree against the previous snapshot.
- **Reconciliation**: React identifies the exact minimal updates required and applies them to the real DOM, optimizing render performance.`
      },
      {
        sectionTitle: "5.2 Component Lifecycle, State, and Props",
        content: `- **Props (Properties)**: Read-only data passed from parent to child components, establishing a predictable, one-way data flow.
- **State**: Mutable, local data managed inside a component. Modifying state triggers a re-render cycle, updating the UI.`,
        codeSnippet: {
          language: "tsx",
          code: `import React, { useState } from "react";

interface CounterProps {
  initialValue: number;
}

export function SimpleCounter({ initialValue }: CounterProps) {
  const [count, setCount] = useState<number>(initialValue);

  return (
    <div className="p-4 border rounded shadow-md text-center">
      <p className="text-xl font-bold">Counter: {count}</p>
      <div className="flex justify-center gap-2 mt-4">
        <button onClick={() => setCount(count - 1)} className="px-3 py-1 bg-red-500 text-white rounded">-</button>
        <button onClick={() => setCount(count + 1)} className="px-3 py-1 bg-green-500 text-white rounded">+</button>
      </div>
    </div>
  );
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "React Setup & Intro to JSX", details: "Vite React scaffolding, JSX rules, expressions, and differences between React and HTML." },
      { day: "Tuesday", topic: "Props & Custom Components", details: "Deconstructing functional components, passing props, setting default prop boundaries, and component composition." },
      { day: "Wednesday", topic: "State & useState Hook", details: "Component-level states, the useState hook, updater functions, and avoiding state direct mutations." },
      { day: "Thursday", topic: "Lists & Keys Rendering", details: "Iterating lists using map(), the importance of stable 'key' props, and conditional render engines." },
      { day: "Friday", topic: "Event System in React", details: "Synthetic events, passing parameters to event handlers, form inputs, and state updates." }
    ],
    handsOnLab: {
      title: "Modular Product Grid Catalog",
      steps: [
        "Construct a nested Product Card component receiving item specifications via props.",
        "Assemble a Product Grid rendering standard product lists dynamically.",
        "Implement a 'Quick View' modal system triggered by clicking product card buttons."
      ]
    },
    assignments: [
      "Assignment 5.1: Build an interactive Accordion component where clicking a panel header expands or collapses its details.",
      "Assignment 5.2: Code a controlled form collecting registration details, validating inputs, and printing success summaries."
    ],
    codingExercises: [
      {
        title: "Controlled Toggle Switch",
        description: "Create an active/inactive toggle switch component managing React state.",
        startingCode: `import React from 'react';

export function Toggle() {
  // Implement state and toggles
  return <button>Toggle</button>;
}`,
        solution: `import React, { useState } from 'react';

export function Toggle() {
  const [isOn, setIsOn] = useState(false);
  return (
    <button 
      onClick={() => setIsOn(!isOn)}
      className={\`px-4 py-2 rounded-lg text-white font-medium transition \${isOn ? 'bg-emerald-600' : 'bg-zinc-600'}\`}
    >
      {isOn ? 'Active' : 'Inactive'}
    </button>
  );
}`
      }
    ],
    interviewQuestions: [
      {
        question: "Why must we not modify State directly in React?",
        answer: "React relies on state immutability to detect changes. Direct mutations (e.g., state.value = 10) do not change the object reference. This prevents React from realizing that a change has occurred, meaning it won't trigger a re-render or update the DOM."
      },
      {
        question: "What is the significance of the key prop when rendering lists in React?",
        answer: "The 'key' prop serves as a unique identifier for each element. It helps React track which items have changed, been added, or been removed. This enables highly efficient Virtual DOM diffing, preserving component states and preventing rendering bugs."
      }
    ],
    aiPrompts: [
      {
        tool: "ChatGPT",
        prompt: "Refactor this vanilla JS interactive list into clean, modular React functional components, separating state management from visual display: [Insert JS Code]",
        purpose: "Speed up the transition from raw DOM to React paradigms."
      }
    ],
    resources: [
      { title: "React Docs - Quick Start Guide", url: "https://react.dev/learn", type: "Documentation" },
      { title: "React Basics Course on Coursera", url: "https://www.coursera.org", type: "Tutorial" }
    ],
    miniProject: {
      title: "Interactive Interactive Todo Planner",
      description: "Build an interactive, modern to-do task organizer allowing adding tasks, checking off completions, and filtering lists (All/Active/Completed).",
      requirements: [
        "Add, toggle, and delete individual items.",
        "List filtering buttons mapped to state conditions.",
        "Clean, responsive styling with hover animations."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which hook is used to initialize state inside a React functional component?",
        options: [
          "useEffect",
          "useContext",
          "useState",
          "useReducer"
        ],
        correctAnswer: 2,
        explanation: "useState is the built-in React hook designed to store and update reactive states inside a functional component."
      },
      {
        id: 2,
        question: "Why must we never mutate React state directly (e.g., state.items = [...])?",
        options: [
          "It is illegal under standard web security protocols.",
          "It bypasses React's virtual DOM diffing, meaning React won't detect the change and won't trigger a re-render of the UI.",
          "It crashes the browser's JavaScript compiler instantly.",
          "It automatically resets all inputs back to empty values."
        ],
        correctAnswer: 1,
        explanation: "React relies on immutability to determine if reference objects have changed. Mutating state directly prevents the render engine from identifying changes."
      },
      {
        id: 3,
        question: "What is the key purpose of the 'key' prop when rendering arrays or lists in React?",
        options: [
          "To style individual items differently.",
          "To help React identify which items have changed, been added, or been removed, ensuring efficient DOM updates.",
          "To encrypt the item data stored in the Virtual DOM.",
          "To bind click events directly to the lists."
        ],
        correctAnswer: 1,
        explanation: "Keys provide stable identities to array elements, so React can intelligently reorder, insert, or discard elements instead of rendering the whole list from scratch."
      },
      {
        id: 4,
        question: "What is a 'controlled component' in React forms?",
        options: [
          "A component that cannot be edited by the end-user.",
          "A form element whose value is driven and managed entirely by React state rather than the browser DOM.",
          "A component that has access to external databases.",
          "An element styled only with Tailwind responsive classes."
        ],
        correctAnswer: 1,
        explanation: "A controlled component has its value coupled directly with a React state property, updateable only via event handlers (e.g., onChange)."
      },
      {
        id: 5,
        question: "What is the React Virtual DOM?",
        options: [
          "A physical hardware processor for graphic rendering.",
          "A lightweight, in-memory representation of the real DOM that React uses to calculate minimal differences before writing to the actual screen.",
          "An external server that compiles React files into static text.",
          "A system library for managing secure database operations."
        ],
        correctAnswer: 1,
        explanation: "The Virtual DOM allows React to model changes in-memory and batch paint transactions to the real DOM, avoiding expensive layout thrashing."
      }
    ]
  },
  {
    weekNumber: 6,
    title: "Advanced React Hooks & Performance",
    objective: "Deep dive into state synchronization, side effects, performance memoization hooks, and custom hook development.",
    overview: "This week takes students deep into React's reactive engine. They master lifecycle management with useEffect, optimize rendering performance using useMemo, useCallback, and React.memo, and extract modular logic into Custom Hooks.",
    theory: [
      {
        sectionTitle: "6.1 Mastering Side Effects (useEffect Dependency Arrays)",
        content: `Side effects are operations that interact with the outside world (like API fetches, timers, or direct DOM mutations):
- **Empty Array ([])**: Runs once when the component mounts. Cleanups run on unmount.
- **With Dependencies ([state, prop])**: Runs on mount and whenever any dependency value changes.
- **No Array**: Runs on every render cycle. (Avoid this as it causes infinite loops if you update state inside!).
- **Cleanup Function**: Returning a function inside useEffect cancels active requests or event listeners before the component re-renders or unmounts.`
      },
      {
        sectionTitle: "6.2 Memoization and Re-render Optimization",
        content: `- **useMemo**: Caches the *result* of an expensive calculation, recalculating only when dependencies change.
- **useCallback**: Memoizes the *function reference* itself, preventing unnecessary re-renders of child components that receive it as a prop.
- **React.memo**: A higher-order component that skips rendering a component if its props are unchanged.`,
        codeSnippet: {
          language: "tsx",
          code: `import React, { useState, useMemo, useCallback } from "react";

// Optimizing performance with useMemo & useCallback
export function NumberGrid({ items }: { items: number[] }) {
  const [filterThreshold, setThreshold] = useState<number>(0);

  // useMemo prevents recalculating filters unless dependencies change
  const filteredItems = useMemo(() => {
    return items.filter(num => num > filterThreshold);
  }, [items, filterThreshold]);

  // useCallback keeps the function reference stable across renders
  const handleReset = useCallback(() => {
    setThreshold(0);
  }, []);

  return (
    <div>
      <input type="number" value={filterThreshold} onChange={e => setThreshold(Number(e.target.value))} />
      <button onClick={handleReset}>Reset</button>
      <ul>{filteredItems.map(x => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "The useEffect Hook Deep Dive", details: "Side effects, synchronization, cleanup functions, dependencies, and preventing memory leaks." },
      { day: "Tuesday", topic: "Optimizing Performance: useMemo", details: "When to use useMemo, computational bottlenecks, caching values, and verifying performance gains." },
      { day: "Wednesday", topic: "Memoizing Callbacks: useCallback", details: "Strict equality of functions in JS, ref-stability, and pairing useCallback with React.memo." },
      { day: "Thursday", topic: "The useRef Hook & Dom Access", details: "Tracking variables without triggering renders, focused states, and working with external libraries." },
      { day: "Friday", topic: "Developing Custom Hooks", details: "Extracting shared state patterns into clean, reusable hooks (e.g. useFetch, useWindowSize)." }
    ],
    handsOnLab: {
      title: "Optimizing a Large Data Grid Render",
      steps: [
        "Create a tabular interface rendering 1000 items with search filters.",
        "Analyze render lag using the Chrome React Profiler extension.",
        "Add useMemo and React.memo to completely eliminate frame drops and lag."
      ]
    },
    assignments: [
      "Assignment 6.1: Build a custom hook called useLocalStorage to sync state dynamically to client local storage keys.",
      "Assignment 6.2: Write a custom hook called useDebounce to defer rapid prop updates until a specified timeout completes."
    ],
    codingExercises: [
      {
        title: "Create useWindowSize Hook",
        description: "Create a custom hook tracking active viewport browser dimensions.",
        startingCode: `import { useState, useEffect } from "react";

export function useWindowSize() {
  // Implement logic
}`,
        solution: `import { useState, useEffect } from "react";

export function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}`
      }
    ],
    interviewQuestions: [
      {
        question: "When should you NOT use useMemo and useCallback?",
        answer: "You should not use them on trivial computations or standard small components. Every hook carries memory overhead for storing dependency arrays and references. Unnecessary memoization can make code harder to read and actually degrade performance."
      },
      {
        question: "Why does useEffect run twice in developmental modes?",
        answer: "React's StrictMode mounts, unmounts, and remounts your components in development to identify missing cleanup functions (e.g. uncleared subscriptions, WebSockets, or timers) before shipping to production."
      }
    ],
    aiPrompts: [
      {
        tool: "Cursor",
        prompt: "Profile the following React component code and inject appropriate useMemo and useCallback hooks to optimize the rendering path: [Insert Component]",
        purpose: "Automatically optimize complex components."
      }
    ],
    resources: [
      { title: "React Docs - Built-in Hooks Reference", url: "https://react.dev/reference/react", type: "Documentation" },
      { title: "Overreacted - Complete Guide to useEffect", url: "https://overreacted.io/a-complete-guide-to-useeffect/", type: "Blog" }
    ],
    miniProject: {
      title: "Interactive Personal Budget & Expense Tracker",
      description: "Design a dashboard compiling budget records, filtering expenditures, displaying statistics, and persisting all histories dynamically.",
      requirements: [
        "State calculated using high-performance useMemo structures.",
        "Dynamic categorization charts showing percentages of total expenses.",
        "Add, search, filter, and purge transaction logs cleanly."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "What happens if you omit the dependency array in a useEffect hook?",
        options: [
          "The effect runs only once when mounting.",
          "The effect is completely ignored and never runs.",
          "The effect runs on every single render cycle of the component.",
          "React triggers a fatal compiler exception error."
        ],
        correctAnswer: 2,
        explanation: "Omitting the dependency array entirely instructs React to execute that side effect on every single render cycle, which can cause infinite render loops if you set state inside."
      },
      {
        id: 2,
        question: "What does the cleanup function in a useEffect hook do?",
        options: [
          "It deletes unused assets from the public folder.",
          "It runs before the effect is re-executed or when the component unmounts to clean up resources like event listeners or subscriptions.",
          "It resets the component's state to its initial values.",
          "It minifies the compiled JavaScript bundle."
        ],
        correctAnswer: 1,
        explanation: "The cleanup function is returned by your effect. React calls it before executing the effect again and when the component unmounts, avoiding memory leaks."
      },
      {
        id: 3,
        question: "What is the primary purpose of the useMemo hook?",
        options: [
          "To save variables directly into the browser's hard drive.",
          "To memoize (cache) the result of an expensive calculation, recalculating it only when its dependencies change.",
          "To create stateful variables inside class-based components.",
          "To throttle network request frequencies."
        ],
        correctAnswer: 1,
        explanation: "useMemo stores the returned value of a function, reusing it on subsequent renders unless dependencies change, skipping unnecessary expensive compute cycles."
      },
      {
        id: 4,
        question: "When should you use the useCallback hook?",
        options: [
          "To fetch remote REST API streams automatically.",
          "To memoize (cache) a function definition itself, preventing it from being re-created on every render cycle.",
          "To clean up global window resize listeners.",
          "To compile the CSS classes into modern styles."
        ],
        correctAnswer: 1,
        explanation: "useCallback caches the function instance itself. This is critical when passing callbacks to optimized children relying on shallow reference equality."
      },
      {
        id: 5,
        question: "Which hook is best suited for complex state transitions that involve multiple sub-values or state dependencies?",
        options: [
          "useRef",
          "useReducer",
          "useContext",
          "useLayoutEffect"
        ],
        correctAnswer: 1,
        explanation: "useReducer is ideal for complex state objects. It encapsulates state transitions inside a central, testable reducer function with action types."
      }
    ]
  },
  {
    weekNumber: 7,
    title: "TypeScript Integration & Core Typing",
    objective: "Master TypeScript syntax, interfaces, enums, generics, and implement robust static typing within React applications.",
    overview: "This week students elevate their codebase stability. They transition from loosely-typed JavaScript to strongly-typed TypeScript. They learn how to declare strict shapes, define function contract signatures, configure compiler parameters, and strongly type React props, state, events, and hooks.",
    theory: [
      {
        sectionTitle: "7.1 Type Safety: Types vs. Interfaces",
        content: `TypeScript provides compile-time type verification:
- **Interfaces**: Highly extensible structures suited for defining object shapes. They support merging declarations (extending existing properties).
- **Type Aliases**: Highly versatile shapes that can represent primitive types, unions, intersections, or tuples. Unlike interfaces, they cannot be redeclared to merge properties.`
      },
      {
        sectionTitle: "7.2 Advanced TypeScript Types (Generics, Utility Types)",
        content: `- **Generics (Type Parameters)**: Allows writing reusable, flexible components that adapt to different data types while maintaining strict safety.
- **Utility Types**: Built-in helper operations to transform types:
  - \`Partial<T>\`: Makes all properties of T optional.
  - \`Readonly<T>\`: Prevents updating object values.
  - \`Record<K, T>\`: Maps key properties to specified types.`,
        codeSnippet: {
          language: "ts",
          code: `// Reusable Generic API Fetch Response Interface
interface ApiResponse<T> {
  data: T;
  status: number;
  success: boolean;
  timestamp: string;
}

interface User {
  id: string;
  name: string;
  email: string;
}

// Function strongly typed using the Generic pattern
async function fetchUser(): Promise<ApiResponse<User>> {
  const res = await fetch("/api/user");
  return await res.json();
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Intro to TS & Compiler", details: "TS advantages, tsconfig.json configurations, explicit vs implicit variables, and basic primitive types." },
      { day: "Tuesday", topic: "Interfaces & Type Aliases", details: "Defining complex objects, extending structures, union types, intersection operators, and literal types." },
      { day: "Wednesday", topic: "Enums & Standard Tuples", details: "Declare and utilize string enums, index structures, array tuples, and literal types safety." },
      { day: "Thursday", topic: "TypeScript in React Components", details: "Typing React Functional Components (React.FC), typing Props, useState parameters, and useRef shapes." },
      { day: "Friday", topic: "Generics & Standard Utilities", details: "Writing generic functions, generic components, Pick, Omit, Partial, and Record utilities." }
    ],
    handsOnLab: {
      title: "Converting JS Todo into TS Core",
      steps: [
        "Take a standard working JavaScript list component.",
        "Add explicit types for items, click handlers, state setters, and input events.",
        "Resolve all compile-time errors in VS Code and enforce strict compiler settings."
      ]
    },
    assignments: [
      "Assignment 7.1: Write a generic lookup cache object class that stores and retrieves key-value pairs with strict type safety.",
      "Assignment 7.2: Map out explicit TS type interfaces representing nested product inventory trees."
    ],
    codingExercises: [
      {
        title: "Strict Props Typing",
        description: "Configure proper TS interfaces for an interactive card component.",
        startingCode: `import React from 'react';

export function UserCard({ name, age, onStatusChange }) {
  return (
    <div>
      <p>{name} is {age} years old.</p>
      <button onClick={() => onStatusChange("active")}>Activate</button>
    </div>
  );
}`,
        solution: `import React from 'react';

interface UserCardProps {
  name: string;
  age: number;
  onStatusChange: (status: "active" | "inactive") => void;
}

export function UserCard({ name, age, onStatusChange }: UserCardProps) {
  return (
    <div className="p-4 border rounded shadow-sm">
      <p className="text-sm font-semibold">{name} is {age} years old.</p>
      <button 
        onClick={() => onStatusChange("active")} 
        className="mt-2 px-3 py-1 bg-indigo-600 text-white rounded text-xs"
      >
        Activate
      </button>
    </div>
  );
}`
      }
    ],
    interviewQuestions: [
      {
        question: "What is the difference between Types and Interfaces in TypeScript?",
        answer: "Interfaces are designed to declare object shapes and support automatic declaration merging (adding fields dynamically). Type aliases are more versatile; they can define unions, intersections, primitives, and tuples, but they cannot be re-declared to merge properties."
      },
      {
        question: "Explain what Generics are and why they are useful.",
        answer: "Generics allow developers to create components or helper functions that work with multiple types while preserving type safety. Instead of using 'any', generics accept a type parameter (like <T>), ensuring that input and output types match and remain strictly verified at compile-time."
      }
    ],
    aiPrompts: [
      {
        tool: "Gemini",
        prompt: "Refactor this legacy JavaScript file containing several complex data manipulation functions into 100% type-safe, strict-mode TypeScript: [Insert Code]",
        purpose: "Rapidly automate TypeScript migration workflows."
      }
    ],
    resources: [
      { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", type: "Documentation" },
      { title: "Total TypeScript by Matt Pocock", url: "https://www.totaltypescript.com", type: "Tutorial" }
    ],
    miniProject: {
      title: "Corporate Employee Dashboard Panel",
      description: "Build an interactive, type-safe administration grid displaying staff metrics, filter options, active status shifts, and profile updates.",
      requirements: [
        "100% error-free TS strict-mode compiling.",
        "Employee records structured using strict custom type interfaces.",
        "Type-safe form handlers validating changes securely."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which utility type converts all properties of an interface to be optional?",
        options: [
          "Omit<T, K>",
          "Partial<T>",
          "Pick<T, K>",
          "Record<K, T>"
        ],
        correctAnswer: 1,
        explanation: "Partial<T> is a built-in utility type that constructs a type with all properties of T set to optional."
      },
      {
        id: 2,
        question: "What is the primary difference between an interface and a type alias in TypeScript?",
        options: [
          "Interfaces are only for functions, while types are only for objects.",
          "Interfaces can be declared multiple times to perform declaration merging, whereas type aliases cannot be reopened.",
          "Type aliases compile to native JavaScript, while interfaces are deleted before running.",
          "There is no difference; they can be used interchangeably in all situations without exception."
        ],
        correctAnswer: 1,
        explanation: "Interfaces allow declaration merging (re-opening of interfaces to append properties), while type aliases are static definitions that cannot be duplicated."
      },
      {
        id: 3,
        question: "How do you specify that a certain parameter in a TypeScript function is optional?",
        options: [
          "By prefixing the name with a hash sign (#)",
          "By appending a question mark (?) after the parameter name",
          "By wrapping the entire type in array brackets",
          "By declaring it inside a try-catch block"
        ],
        correctAnswer: 1,
        explanation: "A question mark after a property/parameter name designates it as optional, mapping its type to include undefined (e.g. param?: string)."
      },
      {
        id: 4,
        question: "What is the purpose of Generics in TypeScript?",
        options: [
          "To create components or functions that can work with a variety of types while maintaining static type safety.",
          "To compile types into generic JavaScript classes.",
          "To disable the type checker for external packages.",
          "To standardise the visual dimensions of UI cards."
        ],
        correctAnswer: 0,
        explanation: "Generics allow developers to pass type arguments as parameters, creating reusable code structures that retain precise, compile-time type verification."
      },
      {
        id: 5,
        question: "What does the 'any' type represent in TypeScript, and why is its excessive use discouraged?",
        options: [
          "It stands for asynchronous, and it slows down network requests.",
          "It represents any arbitrary type, effectively disabling static type checking and bypassing the benefits of TypeScript.",
          "It restricts elements to hold only numeric numbers.",
          "It is a special security encryption wrapper."
        ],
        correctAnswer: 1,
        explanation: "Using 'any' turns off TypeScript's compiler static check checks on that value, increasing the risk of unhandled runtime errors."
      }
    ]
  },
  {
    weekNumber: 8,
    title: "Next.js App Router & Performance",
    objective: "Master modern Next.js concepts, directory layouts, routing pathways, Server Components, and metadata configurations.",
    overview: "This week introduces Next.js, the leading production React framework. Students learn to build production-ready applications utilizing file-system routing, layouts, server-side rendering (SSR), client-side interactivity (CSR), SEO metadata, and image/font optimization.",
    theory: [
      {
        sectionTitle: "8.1 App Router and File-System Routing",
        content: `Next.js uses a layout-first folder router:
- **app/**: The root folder directory.
- **page.tsx**: Defines the publicly accessible route handler for that directory.
- **layout.tsx**: Wraps child routes in a persistent layout, preserving state on transitions.
- **loading.tsx**: Displays a temporary loading state using React Suspense.
- **error.tsx**: Displays fallback UI to handle runtime exceptions gracefully inside that route segment.`
      },
      {
        sectionTitle: "8.2 React Server Components (RSC) vs. Client Components",
        content: `- **Server Components (Default)**: Rendered on the server. They reduce client-side bundle size, improve performance, and allow querying databases directly without additional API routes.
- **Client Components ('use client')**: Hydrated on the client. Essential for interactivity (hooks like useState, useEffect, and event listeners).`
      },
      {
        sectionTitle: "8.3 Next.js Built-in Optimizations",
        content: `- **next/image**: Prevents layout shifts (CLS), resizes images automatically, and serves optimized formats like WebP.
- **next/font**: Self-hosts Google Fonts locally to eliminate third-party network requests.`,
        codeSnippet: {
          language: "tsx",
          code: `// Next.js Server Component Example (app/blog/page.tsx)
import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
}

// Fetches data on the server during rendering
async function getPosts(): Promise<BlogPost[]> {
  const res = await fetch("https://api.example.com/posts", {
    next: { revalidate: 3600 } // Cache post contents, revalidate every hour
  });
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-6">Our Engineering Blog</h1>
      <div className="grid gap-4">
        {posts.map(post => (
          <article key={post.id} className="p-4 border rounded-lg">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-zinc-600 mt-2">{post.excerpt}</p>
            <Link href={\`/blog/\${post.id}\`} className="text-indigo-600 hover:underline mt-4 inline-block">
              Read Article &rarr;
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Intro to Next.js & Folders", details: "Next.js philosophy, folder-based routing, pages, nested layouts, and static metadata configurations." },
      { day: "Tuesday", topic: "Server vs Client Components", details: "Hydration mechanics, benefits of Server Components, boundaries, and proper 'use client' integration." },
      { day: "Wednesday", topic: "Data Fetching & Revalidation", details: "Server fetch techniques, static site generation, incremental static regeneration (ISR), and SSR." },
      { day: "Thursday", topic: "Dynamic Routes & Params", details: "Dynamic folder routes ([id]), capturing route parameters, catch-all routing, and generateStaticParams." },
      { day: "Friday", topic: "Built-in Optimizations", details: "Optimized Image components, next/font optimization, next/script, and layout layout shift prevention." }
    ],
    handsOnLab: {
      title: "Building a Static Portfolio Site",
      steps: [
        "Initialize a new Next.js App Router structure.",
        "Design nested sidebar navigation templates using layout files.",
        "Incorporate highly-optimized next/image component banners securely."
      ]
    },
    assignments: [
      "Assignment 8.1: Create a dynamically routed engineering portfolio utilizing folders, capturing route parameters, and displaying project descriptions.",
      "Assignment 8.2: Implement dynamic SEO metadata generation based on routing params."
    ],
    codingExercises: [
      {
        title: "Dynamic Route Layout",
        description: "Given Next.js routing parameters, configure type interfaces and print parameter IDs.",
        startingCode: `// Configure a Next.js dynamic page receiving route parameters
export default function BlogPostPage({ params }) {
  // Return post UI
}`,
        solution: `interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Post Viewer</h1>
      <p className="mt-2 text-sm text-zinc-500">Currently displaying post ID: {resolvedParams.id}</p>
    </div>
  );
}`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain the difference between React Server Components (RSC) and Client Components.",
        answer: "Server Components are rendered exclusively on the server, which keeps their dependencies out of the client-side JavaScript bundle and improves initial page load speed. Client Components are compiled, sent to the browser, and hydrated there. They are required whenever you use interactive features like useState, useEffect, or browser APIs."
      },
      {
        question: "How does caching work in Next.js data fetching?",
        answer: "Next.js overrides the standard browser fetch API to provide automatic caching. By default, fetch requests cache data indefinitely. You can customize this behavior by setting 'force-cache' for static assets, 'no-store' to bypass caching for real-time requests, or using Next.js revalidation rules to update cached content at specified intervals."
      }
    ],
    aiPrompts: [
      {
        tool: "Claude",
        prompt: "Draft a modern Next.js dynamic blog layout featuring Server Components, full Suspense-based loading state fallback screens, and semantic SEO metadata structures: [Insert Specs]",
        purpose: "Rapidly draft professional app templates."
      }
    ],
    resources: [
      { title: "Next.js official documentation", url: "https://nextjs.org/docs", type: "Documentation" },
      { title: "Lee Robinson - Next.js Insights", url: "https://leerob.io", type: "Blog" }
    ],
    miniProject: {
      title: "Next.js Professional Blog System",
      description: "Assemble a high-performance publishing blog containing index dashboards, categorized views, static page builds, and integrated markdown parser elements.",
      requirements: [
        "Modern layouts styled with responsive Tailwind styling rules.",
        "Optimized image modules avoiding layout shifting completely.",
        "Clean, dynamic metadata headers configured on individual post screens."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which file is used inside Next.js App Router directories to display custom fallback UI for suspended routes?",
        options: [
          "fallback.tsx",
          "loading.tsx",
          "pending.tsx",
          "spinner.tsx"
        ],
        correctAnswer: 1,
        explanation: "loading.tsx uses React Suspense under the hood to automatically display a clean loading fallback UI while route data is fetching."
      },
      {
        id: 2,
        question: "What is the difference between Server Components and Client Components in Next.js?",
        options: [
          "Server Components run only in the browser, while Client Components run on the server.",
          "Server Components render on the server, minimizing client-side JavaScript, while Client Components are hydrated in the browser to support interactivity.",
          "Client Components have direct access to database servers without APIs.",
          "There is no difference; they are identical."
        ],
        correctAnswer: 1,
        explanation: "Server Components are executed and rendered on the server, resulting in a zero-client bundle footprint. Client Components support client-side hooks and browser events."
      },
      {
        id: 3,
        question: "How do you declare that a component in Next.js App Router is a Client Component?",
        options: [
          "By adding 'use client' at the very top of the file.",
          "By naming the file component.client.tsx.",
          "By importing React inside the module.",
          "By wrapping it in a useState hook."
        ],
        correctAnswer: 0,
        explanation: "Adding the 'use client' directive at the top of a file tells Next.js to package the component and its children for client-side execution."
      },
      {
        id: 4,
        question: "Which special file is used in Next.js folder routes to define a persistent header/sidebar shared across multiple pages?",
        options: [
          "page.tsx",
          "layout.tsx",
          "sidebar.tsx",
          "template.tsx"
        ],
        correctAnswer: 1,
        explanation: "layout.tsx serves as a wrapper around matching page routes, preserving state and preventing full structural re-renders on transitions."
      },
      {
        id: 5,
        question: "What is the purpose of the 'not-found.tsx' file in Next.js App Router?",
        options: [
          "To find lost or unlinked asset files in your public directory.",
          "To render a clean, customized 404 fallback page when a route or item does not exist.",
          "To log compiler errors into database servers.",
          "To redirect users back to search engines."
        ],
        correctAnswer: 1,
        explanation: "not-found.tsx automatically renders when the global 'notFound()' function is triggered in an active route handler."
      }
    ]
  },
  {
    weekNumber: 9,
    title: "REST APIs & Modern TanStack Query",
    objective: "Master client-server data synchronization, API integration using Axios, advanced pagination, infinite scrolling, and cached state management with TanStack Query.",
    overview: "This week students elevate their data management. Moving beyond basic fetches, they learn to integrate robust REST APIs with Axios, configure interceptors, handle network states, and implement professional data caching, background fetching, and mutations using TanStack Query.",
    theory: [
      {
        sectionTitle: "9.1 Modern Client-Server Data Operations",
        content: `Production applications require advanced data-fetching features:
- **Axios Interceptors**: Globally intercept request/response payloads to handle auth headers, logging, or error routing.
- **Caching**: Storing query responses in memory to display cached data instantly while refetching in the background, minimizing network requests.`
      },
      {
        sectionTitle: "9.2 TanStack Query (React Query) Architecture",
        content: `TanStack Query manages server-state (data from databases) as a separate concern from local UI state:
- **Queries**: Fetches and caches data with key-based invalidation (\`['products', category]\`).
- **Mutations**: Creates, updates, or deletes data, and triggers cache invalidation to update the UI automatically.
- **Stale-While-Revalidate**: Keeps data available instantly in UI while silently validating updates in the background.`,
        codeSnippet: {
          language: "tsx",
          code: `import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  price: number;
}

// Fetch helper using Axios
const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get("/api/products");
  return data;
};

export function ProductCatalog() {
  const queryClient = useQueryClient();

  // Queries managing state caching & stale timing
  const { data: products, isLoading, isError } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 10000, // consider data fresh for 10 seconds
  });

  if (isLoading) return <p className="text-center p-4">Loading Catalog...</p>;
  if (isError) return <p className="text-center p-4 text-red-500">Error fetching products.</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Store Inventory</h2>
      <ul className="grid gap-2">
        {products?.map(p => (
          <li key={p.id} className="p-3 border rounded flex justify-between bg-white dark:bg-zinc-900">
            <span>{p.name}</span>
            <span className="font-semibold">\${p.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Axios vs Fetch & Interceptors", details: "Creating Axios instances, setting base URLs, adding authorization interceptors, and error handling." },
      { day: "Tuesday", topic: "Intro to TanStack Query", details: "Core concept of server state, QueryClientProvider, useQuery, query keys, and caching policies." },
      { day: "Wednesday", topic: "Pagination & Infinite Scrolling", details: "Implementing windowed pagination, useInfiniteQuery, IntersectionObserver, and cursor-based loading." },
      { day: "Thursday", topic: "Data Mutations & Updates", details: "useMutation hook, handling post/put actions, optimistic updates, and cache invalidation." },
      { day: "Friday", topic: "Advanced Query DevTools", details: "Analyzing cache state using React Query Devtools, garbage collection, and custom hooks for queries." }
    ],
    handsOnLab: {
      title: "Building an Infinite-Scroll Feed",
      steps: [
        "Configure useInfiniteQuery fetching sliced pagination mock APIs.",
        "Implement an IntersectionObserver tracking viewport bottom margins.",
        "Trigger fetchNextPage calls dynamically as the user scrolls down."
      ]
    },
    assignments: [
      "Assignment 9.1: Build an interactive search field that fetches auto-suggestions from an API, using TanStack Query to cache queries and prevent duplicate requests.",
      "Assignment 9.2: Implement an optimistic update UI for a task card toggle."
    ],
    codingExercises: [
      {
        title: "Optimistic Task Toggle Mutation",
        description: "Write a TanStack Query useMutation handler that optimistically updates local caches before completing request handshakes.",
        startingCode: `import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleTask() {
  const queryClient = useQueryClient();
  // Write optimistic toggles
}`,
        solution: `import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useToggleTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: number) => {
      const { data } = await axios.patch(\`/api/tasks/\${taskId}/toggle\`);
      return data;
    },
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });
      const previousTasks = queryClient.getQueryData(["tasks"]);
      
      queryClient.setQueryData(["tasks"], (old: any) => 
        old?.map((t: any) => t.id === taskId ? { ...t, completed: !t.completed } : t)
      );

      return { previousTasks };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(["tasks"], context?.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
}`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain Server State vs Local UI State and why we use libraries like TanStack Query.",
        answer: "Local UI State controls browser-only presentation (e.g. modals being open). Server State is data that belongs to a backend database, which is asynchronous, out of the client's direct control, and requires syncing. Standard React state hooks lack built-in caching, background refetching, or automatic deduplication, making dedicated server state managers essential for rich, modern applications."
      },
      {
        question: "What is query invalidation and how does it work?",
        answer: "Query invalidation tells the Query Client that a specific cached query response is now out of date. By invalidating a query key, we instruct the library to instantly refetch the updated data in the background if the query is currently mounted, ensuring the UI remains fresh."
      }
    ],
    aiPrompts: [
      {
        tool: "ChatGPT",
        prompt: "Write a complete custom hook using TanStack Query useInfiniteQuery that implements search filtering and page cursor bindings for an e-commerce grid: [Insert Specs]",
        purpose: "Rapidly draft advanced data-fetching logic."
      }
    ],
    resources: [
      { title: "TanStack Query Official Docs", url: "https://tanstack.com/query/latest", type: "Documentation" },
      { title: "TkDodo's blog - Practical React Query", url: "https://tkdodo.eu/blog/practical-react-query", type: "Blog" }
    ],
    miniProject: {
      title: "E-Commerce Catalog Panel with Infinite Scroll",
      description: "Build an online storefront featuring category sorting, search filters, and an optimized scroll feed powered by TanStack Query.",
      requirements: [
        "Infinite scrolling feed with IntersectionObserver tracking.",
        "Automatic background synchronization for stale data.",
        "Product state caching with background query refetches."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "What is the primary benefit of the staleTime option in TanStack Query?",
        options: [
          "Triggers error alerts when server requests timeout.",
          "Specifies how long data in cache is considered fresh before requesting background updates.",
          "Limits the total number of items stored inside the browser localStorage.",
          "Controls the animation speed of loading fallback states."
        ],
        correctAnswer: 1,
        explanation: "staleTime defines the duration (in milliseconds) that cached data is considered fresh. During this time, the query will not refetch data in the background when the component remounts."
      },
      {
        id: 2,
        question: "What is the main purpose of an Axios Interceptor?",
        options: [
          "To encrypt the local storage database files.",
          "To globally intercept and modify requests (e.g. inject auth tokens) or responses (e.g. handle 401 errors) before they are processed.",
          "To accelerate the network download speeds of static assets.",
          "To block connections from unauthorized countries."
        ],
        correctAnswer: 1,
        explanation: "Interceptors act as middleware for HTTP transactions, letting you centrally inject authorization headers, capture refresh tokens, or format errors."
      },
      {
        id: 3,
        question: "What is the purpose of the 'mutation' operation in TanStack Query?",
        options: [
          "To alter the client's system clock coordinates.",
          "To perform create, update, or delete operations on the server side (data mutations) and handle side-effects.",
          "To cache get requests inside local storage.",
          "To convert responsive CSS classes into active layouts."
        ],
        correctAnswer: 1,
        explanation: "Mutations (useMutation) are designed for write/update/delete requests, providing status flags, error handlings, and invalidation triggers."
      },
      {
        id: 4,
        question: "Which option describes 'query invalidation' in TanStack Query?",
        options: [
          "An error state that corrupts the local cache.",
          "Marking cached query data as stale to trigger an immediate, automatic background refetch of that data.",
          "Deleting the database indexes on servers.",
          "Filtering elements by user permissions."
        ],
        correctAnswer: 1,
        explanation: "Query invalidation instructs TanStack Query that specific keys are out-of-date, forcing a background refetch to synchronize visual states."
      },
      {
        id: 5,
        question: "What does the 'isLoading' property returned by useQuery represent?",
        options: [
          "A boolean flag indicating that the server database is overloaded.",
          "A state indicating that the query is fetching for the first time and has no cached data yet.",
          "An error alert that blocks user inputs.",
          "The time elapsed since the request started."
        ],
        correctAnswer: 1,
        explanation: "isLoading is true only during the initial hard fetch of a query. If there is cached data, it is false, and 'isFetching' becomes true during background updates."
      }
    ]
  },
  {
    weekNumber: 10,
    title: "Form Validation (React Hook Form + Zod) & Auth",
    objective: "Implement highly performant forms with React Hook Form and Zod validation, and configure secure authentication flows.",
    overview: "This week students build secure interactive features. They learn to manage complex forms with React Hook Form, validate inputs with Zod schemas, prevent unnecessary re-renders, and configure safe JWT and OAuth login flows with AuthJS/NextAuth.",
    theory: [
      {
        sectionTitle: "10.1 High-Performance Form Handling",
        content: `Standard React forms trigger a re-render on every keystroke, which degrades performance in large forms:
- **React Hook Form**: Utilizes uncontrolled components with refs. It registers inputs to manage values internally, triggering re-renders only when validations fail or inputs shift status.
- **Zod Schemas**: A TypeScript-first library that validates complex data shapes. It defines type contracts and prints clear error messages for invalid inputs.`
      },
      {
        sectionTitle: "10.2 Modern Web Authentication Flows",
        content: `- **JWT (JSON Web Tokens)**: Cryptographically signed payloads representing user identities. Stored securely inside HTTP-only cookies to prevent XSS (Cross-Site Scripting) data theft.
- **OAuth 2.0 / NextAuth**: Delegate login authentication to trusted third parties (like Google, GitHub). The provider returns credentials upon authorization, simplifying account creation.`
        ,
        codeSnippet: {
          language: "tsx",
          code: `import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Zod schema representing robust validation parameters
const loginSchema = z.object({
  email: z.string().email("Please provide a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters long."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function AccessibleLoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log("Form successfully validated & submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto p-6 space-y-4 bg-white dark:bg-zinc-900 border rounded-xl shadow-sm">
      <h3 className="text-xl font-bold">Secure Account Access</h3>
      <div>
        <label htmlFor="email" class="block text-sm font-medium">Email Address</label>
        <input id="email" type="email" {...register("email")} className="mt-1 w-full px-3 py-2 border rounded-md" />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="password" class="block text-sm font-medium">Password</label>
        <input id="password" type="password" {...register("password")} className="mt-1 w-full px-3 py-2 border rounded-md" />
        {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
      </div>
      <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700">Login</button>
    </form>
  );
}`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "React Hook Form Basics", details: "useForm hook, registering inputs, controlled vs uncontrolled inputs, submission handling." },
      { day: "Tuesday", topic: "Zod Schema Validations", details: "Setting schema restrictions, custom error messages, matching fields (passwords), and form resolvers." },
      { day: "Wednesday", topic: "Auth Concepts: Sessions vs JWT", details: "Authentication vs Authorization, cookies vs localStorage, session state, and JWT structures." },
      { day: "Thursday", topic: "Integrating NextAuth / AuthJS", details: "NextAuth providers configuration, JWT session callbacks, sign-in/sign-out helper hooks." },
      { day: "Friday", topic: "Google & GitHub Social Auth", details: "Configuring client IDs, callback routes, secure redirect rules, and persistent login states." }
    ],
    handsOnLab: {
      title: "Type-safe User Registration Form",
      steps: [
        "Create a complex form collecting usernames, passwords, age, and profile urls.",
        "Enforce password criteria (capital letter, number, special char) with Zod schemas.",
        "Display specific helpful error messages and toggle form focus when validation fails."
      ]
    },
    assignments: [
      "Assignment 10.1: Build an interactive password strength meter that evaluates entries in real-time against Zod validation criteria.",
      "Assignment 10.2: Configure an API route checking username availability during registration."
    ],
    codingExercises: [
      {
        title: "Create Zod Schema",
        description: "Write a Zod validation schema representing a secure profile update form.",
        startingCode: `import * as z from 'zod';

export const profileSchema = z.object({
  // Write profile validators
});`,
        solution: `import * as z from 'zod';

export const profileSchema = z.object({
  username: z.string().min(3, "Username must contain at least 3 characters.").max(15, "Username cannot exceed 15 characters."),
  website: z.string().url("Please provide a valid website URL.").optional().or(z.literal("")),
  bio: z.string().max(160, "Bio description cannot exceed 160 characters."),
});`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain how React Hook Form minimizes component re-renders compared to controlled components.",
        answer: "Controlled components store input state in React (using useState), triggering a complete component re-render on every keystroke. React Hook Form registers inputs as uncontrolled components (using refs) and reads input values only during validation checks, which avoids expensive typing lag."
      },
      {
        question: "Why should JWTs be stored in HTTP-only cookies instead of localStorage?",
        answer: "localStorage is vulnerable to Cross-Site Scripting (XSS) attacks; any malicious third-party script running in the browser can read the token. HTTP-only cookies are inaccessible to client-side scripts, protecting the JWT from being compromised."
      }
    ],
    aiPrompts: [
      {
        tool: "Claude",
        prompt: "Draft a Zod schema validating a complex nested credit-card transaction payload, ensuring strict date comparisons and proper card number validations: [Insert Specs]",
        purpose: "Rapidly draft complex schemas."
      }
    ],
    resources: [
      { title: "React Hook Form Guide", url: "https://react-hook-form.com/get-started", type: "Documentation" },
      { title: "NextAuth.js Documentation", url: "https://next-auth.js.org", type: "Documentation" }
    ],
    miniProject: {
      title: "Secure Profile Authentication Portal",
      description: "Assemble a secure web application featuring controlled registration forms, validation triggers, JWT tokens, and OAuth credentials.",
      requirements: [
        "User registration with strict schema validations.",
        "Social login buttons (Google & GitHub) mapped to callback structures.",
        "Private dashboard route accessible only to authenticated users."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which option explains the main security benefit of HTTP-only cookies?",
        options: [
          "Encrypts network requests automatically.",
          "Prevents client-side scripts (JS) from reading or accessing cookie contents, protecting against XSS.",
          "Requires users to enter double authenticator codes during login.",
          "Speeds up the loading time of secure server API routes."
        ],
        correctAnswer: 1,
        explanation: "HTTP-only cookies are inaccessible to client-side JavaScript, which protects stored tokens (like JWTs) from being stolen in XSS attacks."
      },
      {
        id: 2,
        question: "What is the main performance benefit of React Hook Form compared to traditional controlled inputs?",
        options: [
          "It converts forms into static SVG graphics.",
          "It uses uncontrolled inputs under the hood to manage form values, avoiding a complete component re-render on every single keystroke.",
          "It stores form details directly on SQL databases.",
          "It speeds up browser window scrolling rates."
        ],
        correctAnswer: 1,
        explanation: "React Hook Form registers inputs as refs, which avoids the overhead of triggering state re-renders for every single keyboard press."
      },
      {
        id: 3,
        question: "What is Zod in the context of modern forms and validations?",
        options: [
          "A database engine for full-text search index operations.",
          "A TypeScript-first schema declaration and validation library.",
          "A styling framework that replaces Tailwind CSS.",
          "A deployment platform for backend servers."
        ],
        correctAnswer: 1,
        explanation: "Zod is a library used to define data structures (schemas), validate form values, and safely parse input structures into static TypeScript types."
      },
      {
        id: 4,
        question: "How does a schema-based validation library like Zod help React developers?",
        options: [
          "It compiles elements into separate assemblies.",
          "It defines clear structure contracts, validates form values against them, and automatically extracts TypeScript types.",
          "It disables the client's browser console logs.",
          "It forces forms to display in popups."
        ],
        correctAnswer: 1,
        explanation: "Zod checks data structures against schemas and automatically triggers validation errors on invalid inputs while serving as a single-source-of-truth for types."
      },
      {
        id: 5,
        question: "Why should JWT access tokens ideally NOT be stored in standard browser localStorage?",
        options: [
          "Because localStorage is limited to 10 bytes of storage.",
          "Because localStorage is vulnerable to Cross-Site Scripting (XSS) attacks, allowing malicious scripts to steal the tokens.",
          "Because localStorage is cleared every time the browser is closed.",
          "Because localStorage only holds numeric variables."
        ],
        correctAnswer: 1,
        explanation: "Local storage is accessible to any script running on the same domain, meaning any compromised library (XSS) could copy the user's login tokens."
      }
    ]
  },
  {
    weekNumber: 11,
    title: "Global State (Zustand) & Premium Shadcn UI",
    objective: "Master global state management using Zustand, and build accessible, beautiful, and interactive user interfaces using Shadcn UI.",
    overview: "This week students build production-quality interfaces. They learn to manage global state with Zustand, construct fast, accessible, styled components using Radix UI primitives and the Shadcn CLI, and optimize performance.",
    theory: [
      {
        sectionTitle: "11.1 Lightweight State Management with Zustand",
        content: `While Redux is verbose and Context API causes unnecessary re-renders of unconcerned child components, Zustand provides a modern alternative:
- **No Boilerplate**: Define actions and initial state in a single, simple store configuration.
- **Selective Subscription**: Components subscribe to specific slices of state. This ensures components only re-render when their subscribed state slice changes, optimizing render performance.`
      },
      {
        sectionTitle: "11.2 Premium UI Construction: Radix UI & Shadcn UI",
        content: `- **Radix UI**: Provides unstyled, accessible UI primitives (modals, dropdowns, tabs) that meet WCAG standards out of the box.
- **Shadcn UI**: A collection of reusable components. Instead of installing them as library packages, you copy their source code directly into your project via the CLI, giving you full customization control.`,
        codeSnippet: {
          language: "ts",
          code: `import { create } from "zustand";

interface ThemeState {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

// Simple, high-performance Zustand Global Store
export const useThemeStore = create<ThemeState>((set) => ({
  isDarkMode: false,
  toggleTheme: () => set((state) => {
    const nextMode = !state.isDarkMode;
    if (nextMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    return { isDarkMode: nextMode };
  }),
}));`
        }
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Context API vs Global Stores", details: "Context render issues, introducing Zustand, defining basic stores, and reading state values." },
      { day: "Tuesday", topic: "Zustand Actions & Persistent Stores", details: "Updating global states, handling async actions, and using the persist middleware to sync with local storage." },
      { day: "Wednesday", topic: "Radix UI & Shadcn Introduction", details: "Radix accessibility primitives, styling headless components, and installing Shadcn CLI configurations." },
      { day: "Thursday", topic: "Building Layouts with Shadcn Components", details: "Integrating Dialogs, Dropdown Menus, Accordions, and Tabs styled with Tailwind CSS." },
      { day: "Friday", topic: "Performance Optimization & Lazy Loading", details: "Code-splitting, React.lazy, dynamic imports, and minimizing bundle size." }
    ],
    handsOnLab: {
      title: "Interactive Global Shopping Cart",
      steps: [
        "Create a Zustand cart store to track selected items, prices, and quantities.",
        "Build a sliding drawer component to show cart items using Shadcn UI.",
        "Implement selective subscriptions to ensure the total price displays updates instantly without re-rendering the whole product grid."
      ]
    },
    assignments: [
      "Assignment 11.1: Build an interactive multi-step form utilizing a global Zustand store to preserve input values across steps.",
      "Assignment 11.2: Style an accessible, nested navigation menu using Shadcn primitives."
    ],
    codingExercises: [
      {
        title: "Create Zustand Cart Store",
        description: "Write a Zustand store to manage cart items and support add and remove operations.",
        startingCode: `import { create } from "zustand";

// Define CartItem and CartStore shapes
export const useCartStore = create((set) => ({
  // Implement cart state and actions
}));`,
        solution: `import { create } from "zustand";

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Omit<CartItem, "qty">) => void;
  removeItem: (id: string) => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (product) => set((state) => {
    const existing = state.items.find(i => i.id === product.id);
    if (existing) {
      return {
        items: state.items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      };
    }
    return { items: [...state.items, { ...product, qty: 1 }] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(i => i.id !== id)
  })),
}));`
      }
    ],
    interviewQuestions: [
      {
        question: "Why does Zustand perform better than React Context for global state management?",
        answer: "React Context triggers a re-render of all consuming components whenever the context value object changes, even if a component only uses an unchanged field. Zustand components subscribe to specific slices of state, which guarantees they only re-render when that exact data changes."
      },
      {
        question: "What is the core philosophy behind Shadcn UI, and how does it differ from Material UI or Chakra?",
        answer: "Traditional libraries like Material UI are compiled npm packages, making them difficult to customize. Shadcn UI uses a CLI to copy component source code directly into your project. This gives you complete customization control and keeps your bundle size small, as you only use the code you need."
      }
    ],
    aiPrompts: [
      {
        tool: "ChatGPT",
        prompt: "Create a fully styled responsive recruitment dashboard using Tailwind CSS and Radix UI primitives, with search inputs and clean typography cards: [Insert Layout Specs]",
        purpose: "Rapidly draft professional layouts."
      }
    ],
    resources: [
      { title: "Zustand GitHub Repository Guide", url: "https://github.com/pmndrs/zustand", type: "Documentation" },
      { title: "Shadcn UI official catalog", url: "https://ui.shadcn.com", type: "Documentation" }
    ],
    miniProject: {
      title: "Interactive Global Recruitment Dashboard",
      description: "Assemble a responsive talent recruiting dashboard featuring job candidate listings, status updates, slide-out details panels, and global filter configurations.",
      requirements: [
        "Global store managing candidate cards and search filters.",
        "Slide-out details panel styled with responsive Shadcn drawers.",
        "Responsive, modern layout with responsive Tailwind grids."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which of the following describes selective subscription in Zustand?",
        options: [
          "Restricts store access to authenticated users only.",
          "Ensures a component only re-renders when its selected slice of state changes.",
          "Performs automatic schema verification on state values.",
          "Limits the total count of components accessing the store."
        ],
        correctAnswer: 1,
        explanation: "Selective subscription ensures that a component only listens and re-renders when the specific properties it selects from the store change."
      },
      {
        id: 2,
        question: "How does Shadcn UI differ from traditional component libraries like Material UI or Chakra UI?",
        options: [
          "Shadcn UI is not installed as an npm dependency; instead, you copy and paste the component code directly into your project via CLI, giving you 100% control over styling.",
          "Shadcn UI requires a relational SQL database to run.",
          "Shadcn UI does not support Tailwind utility classes.",
          "Shadcn UI only works on mobile devices."
        ],
        correctAnswer: 0,
        explanation: "Shadcn CLI places component source code directly into your codebase, allowing direct Tailwind styling adjustments without library constraints."
      },
      {
        id: 3,
        question: "How do you define actions (state changes) in a Zustand store?",
        options: [
          "By writing complex reducers and action dispatch types in separate files.",
          "By defining standard functions inside the store object that invoke the 'set' function to merge state updates.",
          "By wrapping the store in React Context providers.",
          "By modifying the state properties directly on the store reference."
        ],
        correctAnswer: 1,
        explanation: "In Zustand, both state and state-changing functions (actions) are kept within the same store structure, which uses 'set()' to trigger updates."
      },
      {
        id: 4,
        question: "What are Radix UI primitives, which Shadcn UI utilizes under the hood?",
        options: [
          "Pre-styled visual cards that cannot be customized.",
          "Unstyled, accessible, and interactive component foundations designed for building custom design systems.",
          "A series of database queries for fast pagination.",
          "Native HTML elements that replace React hooks."
        ],
        correctAnswer: 1,
        explanation: "Radix UI primitives handle a11y, keyboard navigation, and structural logic, leaving all visual styling to Tailwind inside Shadcn components."
      },
      {
        id: 5,
        question: "Why does Zustand not require a Context Provider to wrap your React application?",
        options: [
          "Because it uses global window objects to sync states.",
          "Because it is an external store that exists outside the React component tree, enabling direct subscriptions anywhere without Provider wrapper nesting.",
          "Because it only manages states for a single active component.",
          "Because it disables re-renders completely for all elements."
        ],
        correctAnswer: 1,
        explanation: "Zustand is built on simple external state closure architecture with custom reactivity hooks, bypassing the React Context performance overhead."
      }
    ]
  },
  {
    weekNumber: 12,
    title: "Deployment (Vercel) & Professional Portfolio",
    objective: "Optimize React code for production, build and deploy on Vercel, configure environment variables, and build a job-ready portfolio.",
    overview: "In this final week, students prepare for their career transitions. They optimize bundles, run production builds, deploy their projects to Vercel, and build high-quality portfolios and resumes to get hired.",
    theory: [
      {
        sectionTitle: "12.1 Building for Production and Deployment",
        content: `Before deploying, you must build and optimize your application:
- **Build Phase**: Compiles TypeScript, runs static optimization checks, code-splits assets, and generates static HTML.
- **Vercel**: A cloud platform optimized for frontend frameworks. It provides CDN distribution, serverless routes, automatic deployments on GitHub commits, and easy environment variable configuration.`
      },
      {
        sectionTitle: "12.2 Getting Hired: Portfolio, Resume & Profiles",
        content: `A junior frontend engineer's portfolio should showcase:
1. **Three High-Quality Projects**: Clear READMEs, clean repository commit history, and live production URLs.
2. **Clear Readme Files**: Include the project goal, tech stack, architecture, and step-by-step installation instructions.
3. **LinkedIn & Profiles**: Keep listings up to date, highlighting technical keywords (React, TypeScript, Next.js, APIs).`
      }
    ],
    dailySchedule: [
      { day: "Monday", topic: "Production Builds & Optimization", details: "Running npm run build, resolving compiler warnings, analyzing bundle sizes, and optimizing assets." },
      { day: "Tuesday", topic: "Deploying to Vercel", details: "Connecting GitHub repositories, configuring builds, environment variables, and setting custom domain pathways." },
      { day: "Wednesday", topic: "Portfolio Development & READMEs", details: "Selecting capstone projects, drafting professional READMEs, and styling a central portfolio site." },
      { day: "Thursday", topic: "Resume & LinkedIn Optimizations", details: "Structuring resumes for ATS, highlighting technical skills, and building professional LinkedIn networks." },
      { day: "Friday", topic: "Bootcamp Wrap-up & Capstones", details: "Presenting final capstone projects, completing mock technical interviews, and graduation celebration." }
    ],
    handsOnLab: {
      title: "Deploying and Configuring on Vercel",
      steps: [
        "Connect your GitHub account to the Vercel cloud dashboard.",
        "Deploy your capstone project, configuring build scripts and environment variables.",
        "Confirm your live production URL is working correctly without runtime console errors."
      ]
    },
    assignments: [
      "Assignment 12.1: Submit your live production portfolio URL and matching public GitHub repository links.",
      "Assignment 12.2: Complete and submit a professional, resume draft formatted for ATS scanners."
    ],
    codingExercises: [
      {
        title: "Optimized Dynamic Imports",
        description: "Configure lazy loading for a heavy component to improve initial page load speed.",
        startingCode: `import React from 'react';
import { HeavyCharts } from './HeavyCharts';

export function Dashboard() {
  return (
    <div>
      <h3>Dashboard Metrics</h3>
      <HeavyCharts />
    </div>
  );
}`,
        solution: `import React, { lazy, Suspense } from 'react';

// Dynamically import the heavy component
const HeavyCharts = lazy(() => import('./HeavyCharts').then(module => ({ default: module.HeavyCharts })));

export function Dashboard() {
  return (
    <div className="p-4">
      <h3 className="text-lg font-bold">Dashboard Metrics</h3>
      <Suspense fallback={<p className="text-xs text-zinc-500 animate-pulse">Loading charts...</p>}>
        <HeavyCharts />
      </Suspense>
    </div>
  );
}`
      }
    ],
    interviewQuestions: [
      {
        question: "Explain the benefits of lazy loading in React applications.",
        answer: "Lazy loading splits heavy code blocks into smaller chunks that are only loaded when needed. This reduces the initial bundle size, improves page load speeds, and lowers bandwidth usage for your users."
      },
      {
        question: "How do you protect sensitive API keys or credentials in frontend deployments?",
        answer: "Always use environment variables (e.g. process.env) to refer to keys, and store their actual values in your hosting dashboard (like Vercel). Keep backend keys server-side (e.g. Next.js API routes) so they are never exposed to the browser."
      }
    ],
    aiPrompts: [
      {
        tool: "Gemini",
        prompt: "Review my resume and cover letter against this job description, and suggest technical keywords and action verbs to improve ATS compatibility: [Insert Resume & Job Description]",
        purpose: "Tailor your application to get hired."
      }
    ],
    resources: [
      { title: "Vercel Deployment Guide", url: "https://vercel.com/docs", type: "Documentation" },
      { title: "Google Web.dev - Modern Web Performance", url: "https://web.dev/fast/", type: "Documentation" }
    ],
    miniProject: {
      title: "Production Portfolio Hub with CI/CD",
      description: "Build and deploy a responsive personal portfolio site to showcase your projects, skills, and resume with automated GitHub deployments.",
      requirements: [
        "100% responsive layout with smooth transitions.",
        "Interactive contact forms with client-side validation.",
        "Full CI/CD integration with automated Vercel deployments."
      ]
    },
    weeklyQuiz: [
      {
        id: 1,
        question: "Which command runs a production build in a standard React/Vite project?",
        options: [
          "npm run dev",
          "npm run start",
          "npm run build",
          "npm run test"
        ],
        correctAnswer: 2,
        explanation: "npm run build runs the compilation and bundle optimization process to generate production-ready static files in the dist folder."
      },
      {
        id: 2,
        question: "What does the process of 'Code Splitting' do in a production build?",
        options: [
          "It divides the development team into two isolated coding groups.",
          "It splits the bundle into smaller, lazy-loaded chunks so that users only download the code needed for the active page, speeding up initial load times.",
          "It separates CSS classes from HTML elements completely.",
          "It duplicates the code to prevent local system crashes."
        ],
        correctAnswer: 1,
        explanation: "Code splitting splits the output JS bundle, ensuring the browser only fetches files critical for the active viewport, which reduces initial payload size."
      },
      {
        id: 3,
        question: "What is the purpose of the '.env' files in modern frontend deployments?",
        options: [
          "To store the HTML layout structures.",
          "To keep non-sensitive public configuration files.",
          "To define environment variables and configure external keys/secrets securely per deployment stage.",
          "To store styling templates for CSS files."
        ],
        correctAnswer: 2,
        explanation: "Environment files store secrets or configurations that differ by environment (development, staging, production) securely, isolating them from source repositories."
      },
      {
        id: 4,
        question: "What is Vercel?",
        options: [
          "A database server designed for SQL queries.",
          "A cloud platform optimized for frontend hosting and serverless functions, featuring automatic deployments via Git connections.",
          "A React library for form validation and field mapping.",
          "A package manager that replaces npm."
        ],
        correctAnswer: 1,
        explanation: "Vercel is a hosting service for static frontends, single page apps, and serverless architectures with seamless CI/CD integration."
      },
      {
        id: 5,
        question: "Which metric measures the time from when a user clicks a link to when the browser receives the first byte of page content?",
        options: [
          "TTFB (Time to First Byte)",
          "FCP (First Contentful Paint)",
          "LCP (Largest Contentful Paint)",
          "CLS (Cumulative Layout Shift)"
        ],
        correctAnswer: 0,
        explanation: "TTFB measures network and server response times, tracking the millisecond latency before page asset delivery begins."
      }
    ]
  }
];
