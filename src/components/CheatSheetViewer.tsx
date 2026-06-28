import { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { cheatSheetsData } from "../data/cheatSheetsData";

const SYSTEM_INSTRUCTION_TEMPLATES = [
  {
    name: "Refactor for Performance & Simplicity",
    promptTemplate: "Act as a Senior Principal Frontend Engineer. Analyze the following code and refactor it to reduce cognitive complexity. Optimize performance using standard JavaScript ES6+ modern operators, implement lazy loading where applicable, and maintain a strict big-O runtime profile. Ensure any state updates are strictly optimized.",
    category: "Refactoring"
  },
  {
    name: "Complete TypeScript Type Conversion",
    promptTemplate: "Act as a Principal TypeScript Architect. Convert the following JavaScript component into a fully type-safe, strict-mode TypeScript component. Define clear and robust interfaces or enums, declare correct types for hooks, props, and synthetic click events, and do not use any 'any' escapes.",
    category: "TypeScript"
  },
  {
    name: "Generate Comprehensive Unit Tests",
    promptTemplate: "Act as a QA Lead Engineer. Generate a comprehensive unit testing suite using Jest and React Testing Library covering multiple edge cases, boundary testing, empty states, and mock handlers for the following React component.",
    category: "Testing"
  },
  {
    name: "Standardize accessible SEO semantics",
    promptTemplate: "Act as an Accessibility Auditor (WCAG 2.1 AA certified). Refactor this markup snippet to utilize correct semantic elements, specify explicit ARIA labels and focus indicators, and ensure fully accessible forms. Document what accessibility improvements were made.",
    category: "Accessibility"
  }
];

export default function CheatSheetViewer() {
  const [activeSheetId, setActiveSheetId] = useState(cheatSheetsData[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Prompt Customizer states
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState(0);
  const [customCode, setCustomCode] = useState("export default function App() {\n  return <div onClick={() => console.log('clicked')}>Submit</div>;\n}");
  const [selectedLanguage, setSelectedLanguage] = useState("TypeScript");
  const [selectedStyling, setSelectedStyling] = useState("Tailwind CSS");
  const [compiledPrompt, setCompiledPrompt] = useState("");
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const activeSheet = cheatSheetsData.find((s) => s.id === activeSheetId);

  const handleCopyItem = (text: string, itemId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(itemId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCompilePrompt = () => {
    const template = SYSTEM_INSTRUCTION_TEMPLATES[selectedTemplateIndex];
    const fullPrompt = `${template.promptTemplate}

Additional Requirements:
- Target Language: ${selectedLanguage}
- Styling Framework: ${selectedStyling}
- Include clear technical explanations explaining what modifications were made.

Target Code Block:
\`\`\`${selectedLanguage.toLowerCase()}
${customCode}
\`\`\``;

    setCompiledPrompt(fullPrompt);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(compiledPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="cheat-sheet-root">
      {/* Sidebar Selectors */}
      <div className="lg:col-span-1 flex flex-col gap-1.5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-xs">
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 px-2">Cheat Sheets</p>
        {cheatSheetsData.map((sheet) => (
          <button
            key={sheet.id}
            onClick={() => {
              setActiveSheetId(sheet.id);
              setCompiledPrompt(""); // Clear customizer compiled prompt when changing sheets
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
              activeSheetId === sheet.id
                ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            }`}
          >
            <span>{sheet.title}</span>
            <span className="text-[8px] px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-850 rounded text-zinc-500 font-bold uppercase font-mono">
              {sheet.category}
            </span>
          </button>
        ))}

        <div className="border-t border-zinc-100 dark:border-zinc-800 my-2 pt-2" />
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 px-2">Interactive Tools</p>
        <button
          onClick={() => {
            setActiveSheetId("prompt-builder");
            handleCompilePrompt();
          }}
          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition ${
            activeSheetId === "prompt-builder"
              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-l-2 border-indigo-600"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          }`}
        >
          <Sparkles size={12} className="text-indigo-600" />
          AI Prompt Generator
        </button>
      </div>

      {/* Main Display Pane */}
      <div className="lg:col-span-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-xl shadow-xs">
        {activeSheetId !== "prompt-builder" && activeSheet ? (
          <div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white flex items-center justify-between">
              {activeSheet.title}
              <span className="text-[10px] px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full font-bold uppercase">
                {activeSheet.category}
              </span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Quick-reference reference keys and instructions compiled for students.</p>

            {/* List Table */}
            <div className="mt-6 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-950">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                    <th className="px-4 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300">Command / Code</th>
                    <th className="px-4 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300">Utility Value</th>
                    <th className="px-4 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300">Description</th>
                    <th className="px-4 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300 text-center">Copy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {activeSheet.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 text-xs text-zinc-800 dark:text-zinc-200">
                      <td className="px-4 py-3 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                        {item.key}
                      </td>
                      <td className="px-4 py-3 font-semibold">{item.value}</td>
                      <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400 leading-relaxed text-[11px]">
                        {item.description}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleCopyItem(item.key, `${idx}-${item.key}`)}
                          className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition"
                        >
                          {copiedId === `${idx}-${item.key}` ? (
                            <Check size={12} className="text-emerald-500" />
                          ) : (
                            <Copy size={12} className="text-zinc-400 hover:text-zinc-600" />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Custom AI Prompt Generator */
          <div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <Sparkles className="text-indigo-600" size={18} />
              AI Prompt Customizer & Boilerplate Generator
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Configure your role preferences and custom code, then compile a highly optimized prompt to feed into Cursor, Claude, ChatGPT, or Gemini.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Left Configuration Panel */}
              <div className="md:col-span-1 space-y-4 border-r border-zinc-100 dark:border-zinc-800 pr-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">AI Task Template</label>
                  <select
                    value={selectedTemplateIndex}
                    onChange={(e) => setSelectedTemplateIndex(Number(e.target.value))}
                    className="w-full text-xs border rounded-lg px-3 py-2 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
                  >
                    {SYSTEM_INSTRUCTION_TEMPLATES.map((tpl, i) => (
                      <option key={i} value={i}>
                        {tpl.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Target Language</label>
                  <div className="flex gap-2">
                    {["TypeScript", "JavaScript", "HTML5"].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLanguage(lang)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition border ${
                          selectedLanguage === lang
                            ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-600"
                            : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Styling Framework</label>
                  <div className="flex gap-2">
                    {["Tailwind CSS", "Pure CSS", "CSS Modules"].map((style) => (
                      <button
                        key={style}
                        onClick={() => setSelectedStyling(style)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition border ${
                          selectedStyling === style
                            ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-600"
                            : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleCompilePrompt}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition"
                >
                  Compile Custom Prompt
                </button>
              </div>

              {/* Code input and output */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Your Code Snippet</label>
                  <textarea
                    value={customCode}
                    onChange={(e) => setCustomCode(e.target.value)}
                    placeholder="Paste your source files here..."
                    className="w-full h-[120px] p-3 font-mono text-[10px] bg-zinc-950 text-emerald-400 rounded-xl outline-none border-none resize-none"
                    spellCheck="false"
                  />
                </div>

                {compiledPrompt && (
                  <div className="flex flex-col border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                      <span>Compiled High-Performance Prompt</span>
                      <button
                        onClick={handleCopyPrompt}
                        className="flex items-center gap-1 text-indigo-600 hover:text-indigo-850"
                      >
                        {copiedPrompt ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        {copiedPrompt ? "Prompt Copied" : "Copy Prompt"}
                      </button>
                    </div>
                    <pre className="p-4 font-sans text-[11px] leading-relaxed max-h-[160px] overflow-y-auto scrollbar-thin text-zinc-700 dark:text-zinc-300 select-all whitespace-pre-wrap">
                      {compiledPrompt}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
