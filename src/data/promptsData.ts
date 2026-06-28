import type { AIPromptTemplate } from "../types";

export const promptsData: AIPromptTemplate[] = [
  {
    tool: "Cursor",
    title: "Context-Aware Agentic Editor & Composer",
    category: "Coding",
    whatItDoes: "Cursor is an AI-first code editor forked from VS Code. It indexes your entire repository to provide context-aware autocomplete, file-level edits, and multi-file code generation (using Composer).",
    whenToUse: "Use for direct refactoring, codebase-wide search, generating boilerplate, adding features to existing files, and debugging compile errors.",
    promptText: "Review this component and rewrite it using TypeScript interfaces, while keeping its current styling and structure. Ensure that state handlers are strongly typed.",
    bestPractices: [
      "Use '@Files' or '@Folders' to reference specific context directly in chat or Composer.",
      "Use 'Cmd+I' to open the Composer for multi-file edits, and 'Cmd+K' for inline changes.",
      "Always review diffs line-by-line before accepting code changes."
    ],
    commonMistakes: [
      "Accepting giant blocks of code without verifying import paths or matching variables.",
      "Asking too many general questions in the Composer; use general chat for concepts instead.",
      "Ignoring typescript compilation warnings generated after edits."
    ]
  },
  {
    tool: "Claude",
    title: "System Architecture & High-Fidelity Layouts",
    category: "UI Design",
    whatItDoes: "Anthropic's Claude excels at advanced reasoning, long-context comprehension, design aesthetics, and writing clean, scalable frontend components.",
    whenToUse: "Use for building complex layouts, designing state architectures, creating CSS/Tailwind animations, and generating complete component templates.",
    promptText: "You are an expert UI/UX Engineer. Design a responsive, accessible dashboard grid component using Tailwind CSS and Lucide icons. Focus on whitespace, clean borders, and safe contrast.",
    bestPractices: [
      "Ask for a step-by-step architectural plan before requesting actual code.",
      "Provide high-level design specs (e.g. colors, spacing) to get a matching theme.",
      "Use Artifacts (if available) to preview and iterate on component designs."
    ],
    commonMistakes: [
      "Providing vague design requests like 'make it look modern'.",
      "Pasting massive, unstructured codebases that exceed context windows.",
      "Relying on deprecated Tailwind utility classes in generated code."
    ]
  },
  {
    tool: "Gemini",
    title: "Multimodal Problem Solver & API Integration",
    category: "Coding",
    whatItDoes: "Google Gemini features native multimodality, processing text, code, audio, and images. It provides high-speed text generations and accurate API integrations.",
    whenToUse: "Use for integrating API routes, translating mock data into JSON structures, multimodal troubleshooting, and generating unit tests.",
    promptText: "Write a complete Express API route in TypeScript that handles secure POST requests, validates payloads using a Zod schema, and returns JSON.",
    bestPractices: [
      "Provide structured JSON schemas to get a matching API response structure.",
      "Upload image mocks of layouts to ask Gemini to generate matching Tailwind CSS code.",
      "Provide complete system instruction guides to ensure reliable responses."
    ],
    commonMistakes: [
      "Failing to handle empty or error states returned from API calls.",
      "Mixing up legacy npm packages with modern, updated libraries.",
      "Exposing private API keys in client-side requests."
    ]
  },
  {
    tool: "ChatGPT",
    title: "Versatile Assistant & Algorithmic Refactorer",
    category: "Coding",
    whatItDoes: "OpenAI's ChatGPT is a versatile AI assistant suited for writing scripts, refactoring algorithms, and general troubleshooting.",
    whenToUse: "Use for debugging runtime errors, writing boilerplate configs (Webpack, tsconfig, Tailwind), and refactoring nested loops.",
    promptText: "You are a Senior Technical Writer. Generate a comprehensive JSDoc commenting block and a markdown README for this React component: [Insert Component]",
    bestPractices: [
      "Assign a clear persona (e.g. 'Senior React Developer', 'QA Lead') to get higher-quality code.",
      "Specify performance constraints (e.g. 'O(n) time complexity') when refactoring algorithms.",
      "Ask the model to explain its changes step-by-step."
    ],
    commonMistakes: [
      "Assuming generated code is fully secure; always double-check sanitization and validation.",
      "Failing to specify the language version, which can result in deprecated syntax.",
      "Accepting bloated code blocks with unnecessary comments and logging."
    ]
  },
  {
    tool: "GitHub Copilot",
    title: "Inline Coding Companion & Autocomplete",
    category: "Coding",
    whatItDoes: "GitHub Copilot provides real-time inline code completions as you type in your editor, accelerating your daily coding workflow.",
    whenToUse: "Use for writing repetitive boilerplate, boilerplate tests, and completing standard array maps or filter loops.",
    promptText: "Write a unit test using Jest and React Testing Library that verifies if a button triggers its click handler prop.",
    bestPractices: [
      "Write detailed comments (e.g. '// Filter users by active state') to guide inline autocomplete suggestions.",
      "Use 'Ctrl+Enter' to open a sidebar displaying multiple alternative code suggestions.",
      "Keep variables clearly named so the model can make accurate suggestions."
    ],
    commonMistakes: [
      "Blindly accepting autocomplete suggestions without reading them first.",
      "Expecting Copilot to design complex, multi-file architectures on its own.",
      "Writing poor comments that lead to incorrect code suggestions."
    ]
  },
  {
    tool: "Perplexity",
    title: "Deep Search Grounding & Tech Research",
    category: "Documentation",
    whatItDoes: "Perplexity is an AI-powered conversational search engine that crawls the web in real-time to provide up-to-date answers with citations.",
    whenToUse: "Use for checking API changes, researching new library releases, comparing framework updates, and finding verified documentation.",
    promptText: "What are the latest changes in React 19's server actions? Provide documentation links and concrete code examples.",
    bestPractices: [
      "Always verify cited sources to ensure documentation is accurate.",
      "Ask for comparisons between competing libraries to make informed decisions.",
      "Use specific queries (e.g. 'React Query v5 useQuery syntax') to get the most relevant answers."
    ],
    commonMistakes: [
      "Using Perplexity to write complex, proprietary application logic.",
      "Failing to double-check search results, which can sometimes be out of date.",
      "Using general searches that return generic blogs instead of official documentation."
    ]
  },
  {
    tool: "Figma AI",
    title: "UI Prototype & Component Draft Generator",
    category: "UI Design",
    whatItDoes: "Figma AI assists with layout brainstorming, generates unstyled component wireframes, and automates design-to-code translations.",
    whenToUse: "Use for rapid UI prototyping, finding design patterns, and converting vector curves into CSS properties.",
    promptText: "Generate a modern landing page wireframe for a tech boot camp, featuring a main hero section, course cards, and an pricing grid.",
    bestPractices: [
      "Group layers clearly so the AI can generate accurate component bounds.",
      "Use auto-layout to ensure exported code is fully responsive.",
      "Export SVG shapes directly to use as icons in your React code."
    ],
    commonMistakes: [
      "Expecting exported code to be production-ready without manual refactoring.",
      "Failing to define a consistent design system (colors, typography) before generating layouts.",
      "Using overlapping layers, which can result in broken responsive grids."
    ]
  },
  {
    tool: "Canva AI",
    title: "Visual Asset Creator & Presentation Designer",
    category: "UI Design",
    whatItDoes: "Canva AI uses text prompts to generate visual assets, marketing graphics, icons, and slide presentations.",
    whenToUse: "Use for creating product banners, background graphics, slide decks, and placeholder illustrations.",
    promptText: "Create a modern, clean presentation deck outline for a frontend development bootcamp, using a dark slate background with neon accents.",
    bestPractices: [
      "Maintain a consistent visual theme across all generated assets.",
      "Export images with transparent backgrounds (PNG) to integrate them smoothly into your layouts.",
      "Use high-contrast text on solid backgrounds to ensure accessibility."
    ],
    commonMistakes: [
      "Using cluttered images that make text hard to read.",
      "Failing to compress generated graphics, which can degrade page load speeds.",
      "Using generic templates that don't match your app's unique brand identity."
    ]
  },
  {
    tool: "Notion AI",
    title: "Technical Writing & Document Organizer",
    category: "Documentation",
    whatItDoes: "Notion AI draft summaries, compiles meeting notes, structures course outlines, and formats standard Markdown documentation.",
    whenToUse: "Use for drafting user stories, creating README templates, organizing learning milestones, and editing technical blogs.",
    promptText: "You are a Technical Writer. Convert these unstructured notes into a structured, clear technical documentation outline: [Insert Notes]",
    bestPractices: [
      "Use Notion tables and headers to organize documentation logically.",
      "Ask the AI to shorten sentences to improve clarity.",
      "Configure custom prompt templates for repetitive documentation tasks."
    ],
    commonMistakes: [
      "Publishing AI-generated text without review, which can result in factual errors.",
      "Failing to include clear, real-world code examples in technical docs.",
      "Using overly generic structures that don't meet team-specific requirements."
    ]
  }
];
