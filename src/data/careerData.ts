import type { Flashcard } from "../types";


export interface CareerGuideSection {
  title: string;
  subtitle: string;
  bullets: string[];
  template?: string;
}

export const careerGuides: Record<string, CareerGuideSection> = {
  resume: {
    title: "ATS-Optimized Resume Blueprint",
    subtitle: "How to format your resume to pass Applicant Tracking Systems (ATS) and catch a hiring manager's attention.",
    bullets: [
      "**Single-Column Layout**: Avoid multi-column layouts, tables, images, or sidebars, as they can confuse ATS scanners.",
      "**Standard Font Families**: Use clean, modern fonts like Inter, Arial, or Helvetica.",
      "**Focus on Impact**: Use the Star Method (Situation, Task, Action, Result) to describe your experience. Don't just list your responsibilities; quantify your results (e.g. 'Optimized render performance by 40%').",
      "**Match Keywords**: Tailor your resume to the job description, using matching keywords (e.g. React, TypeScript, Next.js, Tailwind CSS).",
      "**Keep it Concise**: Keep your resume to a single page unless you have more than 5 years of professional experience."
    ],
    template: `[YOUR NAME]
[CITY, STATE] | [PHONE] | [EMAIL] | [LINKEDIN URL] | [GITHUB URL] | [PORTFOLIO URL]

PROFESSIONAL SUMMARY
Motivated Frontend Engineer with [X] years of experience building responsive, accessible web applications. Proficient in React, TypeScript, Next.js, and modern state management. Experienced in utilizing AI tools to optimize workflows and speed up development.

TECHNICAL SKILLS
Languages: JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL
Frameworks & Libraries: React, Next.js, Redux, Zustand, Tailwind CSS, Axios
Tools & DevOps: Git, GitHub, VS Code, Vercel, Netlify, Docker, Jest

PROFESSIONAL EXPERIENCE
Frontend Developer | [Company Name]
[Month, Year] – [Month, Year]
• Led development of a responsive e-commerce storefront, using React and TanStack Query to improve initial page load speeds by 35%.
• Restructured a legacy forms module, using React Hook Form and Zod to reduce form submission errors by 50% and eliminate input lag.
• Integrated Google OAuth and JWT authentication, protecting user sessions and data security.
• Collaborated with design teams in Figma to build accessible, pixel-perfect layouts matching WCAG AA specifications.

PROJECTS
Personal Portfolio & Capstone Dashboard | React, TypeScript, Tailwind, Vercel
• Built a customizable developer portfolio, optimizing assets and lazy-loading heavy charts to achieve a 100/100 Lighthouse performance score.
• Integrated a server-side AI Chat Tutor using the @google/genai SDK to provide students with instant answers to coding questions.`
  },
  github: {
    title: "GitHub Profile Optimization Checklist",
    subtitle: "Make your GitHub profile act as an active portfolio that showcases your skills and code quality.",
    bullets: [
      "**Profile Readme**: Create a personal profile README to introduce yourself, list your skills, and share your live projects.",
      "**Pin Your Best Repositories**: Pin your top 3 projects to your profile, ensuring they have clear, helpful titles.",
      "**Draft Detailed READMEs**: Every pinned repository must have a detailed README with a screenshot/gif, live URL, installation steps, and tech stack details.",
      "**Maintain Clean Commit History**: Avoid large 'final update' commits. Instead, commit frequently with clear, descriptive messages.",
      "**Activity Graph**: Maintain a consistent commit history to show that you are active and coding regularly."
    ]
  },
  linkedin: {
    title: "LinkedIn Profile Masterclass",
    subtitle: "Optimize your LinkedIn profile to attract recruiters and build your professional network.",
    bullets: [
      "**Descriptive Headline**: Don't just list 'Student'. Use a descriptive headline like 'Frontend Engineer | React & TypeScript Developer | AI-Assisted Developer'.",
      "**Detailed About Section**: Write a compelling story about your career transition, your skills, and what you are passionate about building.",
      "**Highlight Projects & Skills**: Add your capstone projects to your profile, listing the technical skills you used for each project.",
      "**Publish Tech Content**: Share your learning milestones, project updates, or short tech articles to build your credibility.",
      "**Connect with Developers**: Connect with hiring managers, recruiters, and other developers in your area to find opportunities."
    ]
  }
};

export const technicalFlashcards: Flashcard[] = [
  {
    id: 1,
    question: "What is the Critical Rendering Path (CRP) in browsers?",
    answer: "The Critical Rendering Path is the sequence of steps the browser takes to convert HTML, CSS, and JavaScript into pixels on the screen. The steps are: DOM creation -> CSSOM creation -> Render Tree -> Layout calculation -> Painting pixels.",
    category: "HTML"
  },
  {
    id: 2,
    question: "What is the difference between inline, block, and inline-block display modes?",
    answer: "Block elements start on a new line and stretch to fill the full width of their container. Inline elements do not start on a new line and only take up as much width as their content (ignores width, height, top/bottom margins). Inline-block elements behave like inline elements but allow configuring width, height, and margins.",
    category: "CSS"
  },
  {
    id: 3,
    question: "Explain closures in JavaScript and provide a common use case.",
    answer: "A closure occurs when an inner function remembers and accesses its outer function scope even after the outer function executes. A common use case is creating private object states or caching values in memorization utilities.",
    category: "JavaScript"
  },
  {
    id: 4,
    question: "What is the difference between state and props in React?",
    answer: "Props are read-only properties passed from parent to child components, establishing a predictable, one-way data flow. State is mutable, local data managed inside a component that triggers a re-render cycle when modified.",
    category: "React"
  },
  {
    id: 5,
    question: "How do interfaces and type aliases differ in TypeScript?",
    answer: "Interfaces are designed to declare object shapes and support automatic declaration merging (adding fields dynamically). Type aliases are more versatile; they can define unions, intersections, primitives, and tuples, but they cannot be re-declared to merge properties.",
    category: "TypeScript"
  },
  {
    id: 6,
    question: "Explain server vs client components in Next.js App Router.",
    answer: "Server Components are rendered on the server, which keeps their dependencies out of the client-side JavaScript bundle and improves initial page load speed. Client Components are compiled, sent to the browser, and hydrated there. They are required whenever you use interactive features like useState, useEffect, or browser APIs.",
    category: "Next.js"
  }
];
export const systemDesignAndBehavioral = [
  {
    question: "How do you handle a disagreement with a team member on a technical decision?",
    answer: "I approach disagreements by focusing on the project's goals. I schedule a brief discussion to walk through the technical pros and cons of both approaches (such as performance or complexity). If we are still split, I create a quick prototype to test both options or seek guidance from our tech lead to keep the project moving forward."
  },
  {
    question: "What are some strategies to optimize the initial page load speed of a React application?",
    answer: "Strategies include: code-splitting using lazy loading and Suspense, optimizing and compressing images (using WebP or next/image), lazy loading heavy third-party scripts, caching server data with TanStack Query, self-hosting fonts to reduce network requests, and removing unused dependencies."
  }
];
