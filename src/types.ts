export interface Topic {
    title: string;
    description: string;
  }
  
  export interface DailySchedule {
    day: string;
    topic: string;
    details: string;
  }
  
  export interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }
  
  export interface CodingExercise {
    title: string;
    description: string;
    startingCode: string;
    solution: string;
  }
  
  export interface WeeklyData {
    weekNumber: number;
    title: string;
    objective: string;
    overview: string;
    theory: {
      sectionTitle: string;
      content: string;
      codeSnippet?: {
        language: string;
        code: string;
      };
    }[];
    dailySchedule: DailySchedule[];
    handsOnLab: {
      title: string;
      steps: string[];
    };
    assignments: string[];
    codingExercises: CodingExercise[];
    interviewQuestions: {
      question: string;
      answer: string;
    }[];
    aiPrompts: {
      tool: string;
      prompt: string;
      purpose: string;
    }[];
    resources: {
      title: string;
      url: string;
      type: string;
    }[];
    miniProject: {
      title: string;
      description: string;
      requirements: string[];
    };
    weeklyQuiz: QuizQuestion[];
  }
  
  export interface AIPromptTemplate {
    tool: string;
    title: string;
    category: "Coding" | "Debugging" | "UI Design" | "Testing" | "Documentation";
    whatItDoes: string;
    whenToUse: string;
    promptText: string;
    bestPractices: string[];
    commonMistakes: string[];
  }
  
  export interface CheatSheet {
    id: string;
    title: string;
    category: string;
    items: {
      key: string;
      value: string;
      description?: string;
    }[];
  }
  
  export interface Flashcard {
    id: number;
    question: string;
    answer: string;
    category: "HTML" | "CSS" | "JavaScript" | "React" | "TypeScript" | "Next.js" | "System Design" | "Behavioral";
  }
  