import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Award, RefreshCw, ChevronRight, HelpCircle } from "lucide-react";
import type { QuizQuestion } from "../types";

interface InteractiveQuizProps {
  questions: QuizQuestion[];
  weekNumber: number;
}

export default function InteractiveQuiz({ questions, weekNumber }: InteractiveQuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [savedScores, setSavedScores] = useState<Record<number, number>>({});

  useEffect(() => {
    // Load saved scores
    const saved = localStorage.getItem("bootcamp_quiz_scores");
    if (saved) {
      try {
        setSavedScores(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse quiz scores:", err);
      }
    }
  }, []);

  // Reset quiz states when week changes
  useEffect(() => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  }, [weekNumber]);

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || isAnswered) return;

    const currentQuestion = questions[currentQuestionIdx];
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIdx + 1 < questions.length) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
      // Save score to local storage
      const finalScore = Math.round((score / questions.length) * 100);
      const updatedScores = { ...savedScores, [weekNumber]: finalScore };
      setSavedScores(updatedScores);
      localStorage.setItem("bootcamp_quiz_scores", JSON.stringify(updatedScores));
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="p-6 text-center border rounded-xl bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
        <HelpCircle className="mx-auto text-zinc-400 mb-2" size={40} />
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">No quiz questions available for this week.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIdx];
  const progressPercentage = Math.round(((currentQuestionIdx) / questions.length) * 100);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm p-6" id={`quiz-week-${weekNumber}`}>
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 text-xs font-bold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded">
            Week {weekNumber} Quiz
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            Question {currentQuestionIdx + 1} of {questions.length}
          </span>
        </div>
        {savedScores[weekNumber] !== undefined && (
          <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <Award size={12} />
            Best Score: {savedScores[weekNumber]}%
          </div>
        )}
      </div>

      {!quizCompleted ? (
        <div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">
            {currentQuestion.question}
          </h3>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              let optionClass = "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50";
              
              if (selectedOption === idx) {
                optionClass = "border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-900 dark:text-indigo-300";
              }
 
              if (isAnswered) {
                if (idx === currentQuestion.correctAnswer) {
                  optionClass = "border-emerald-500 dark:border-emerald-600 bg-emerald-50/30 dark:bg-emerald-950/10 text-emerald-900 dark:text-emerald-300 font-semibold";
                } else if (selectedOption === idx) {
                  optionClass = "border-red-500 dark:border-red-600 bg-red-50/30 dark:bg-red-950/10 text-red-900 dark:text-red-300 font-semibold";
                } else {
                  optionClass = "opacity-40 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition flex items-start gap-3 ${optionClass}`}
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-500">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isAnswered && idx === currentQuestion.correctAnswer && (
                    <CheckCircle className="text-emerald-500" size={16} />
                  )}
                  {isAnswered && selectedOption === idx && idx !== currentQuestion.correctAnswer && (
                    <XCircle className="text-red-500" size={16} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div className="mt-6 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <p className="font-bold text-zinc-800 dark:text-zinc-300 mb-1">
                {selectedOption === currentQuestion.correctAnswer ? "🎉 Correct!" : "❌ Incorrect"}
              </p>
              {currentQuestion.explanation}
            </div>
          )}

          {/* Action Button */}
          <div className="mt-6 flex justify-end">
            {!isAnswered ? (
              <button
                onClick={handleAnswerSubmit}
                disabled={selectedOption === null}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-1 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-sm transition"
              >
                {currentQuestionIdx + 1 < questions.length ? "Next Question" : "Finish Quiz"}
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <Award className="mx-auto text-indigo-600 dark:text-indigo-500 mb-4 animate-bounce" size={56} />
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Week {weekNumber} Quiz Completed!</h3>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
            You scored <strong className="text-indigo-600 dark:text-indigo-400">{score}</strong> out of{" "}
            <strong>{questions.length}</strong> ({Math.round((score / questions.length) * 100)}%)
          </p>

          <div className="mt-6 p-4 rounded-xl border max-w-sm mx-auto bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
            {score === questions.length ? (
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">Perfect Score! You are standard-ready for this week's technical reviews!</p>
            ) : score >= questions.length * 0.7 ? (
              <p className="font-semibold text-amber-600 dark:text-amber-400">Solid Effort! Read up on any incorrect questions and retake to hit 100%.</p>
            ) : (
              <p className="font-semibold text-red-600 dark:text-red-400">Needs review. We recommend reading through the curriculum content, experimenting in the sandbox, and testing again.</p>
            )}
          </div>

          <button
            onClick={resetQuiz}
            className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
          >
            <RefreshCw size={14} />
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}
