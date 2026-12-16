"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  question: string;
  correctOption: string;
  wrongOption: string;
  explanationCorrect?: string;
  explanationWrong?: string;
}

export default function Quiz({
  quiz,
  lessonSlug,
  roleSlug,
  levelSlug,
}: {
  quiz: { _id: string; title: string; questions: Question[] };
  lessonSlug: string;
  roleSlug: string;
  levelSlug: string;
}) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<"correct" | "wrong" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const q = quiz.questions[current];

  const handleAnswer = (choice: "correct" | "wrong") => {
    if (selected) return;
    setSelected(choice);
    if (choice === "correct") {
      setScore((value) => value + 1);
    }
  };

  const handleNext = () => {
    if (!selected || current >= quiz.questions.length - 1) return;
    setCurrent((value) => value + 1);
    setSelected(null);
  };

  const handleSubmit = async () => {
    if (!selected || isSubmitting) return;
    setIsSubmitting(true);
    const percentage = Math.round((score / quiz.questions.length) * 100);

    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonSlug,
          roleSlug,
          levelSlug,
          status: "completed",
          score: percentage,
        }),
      });
    } finally {
      window.location.href = `/explore/${roleSlug}/${levelSlug}/${lessonSlug}/score?score=${percentage}`;
    }
  };

  // dynamic feedback text
  const feedback =
    selected === "correct"
      ? q.explanationCorrect ?? "Correct!"
      : selected === "wrong"
      ? q.explanationWrong ?? "Wrong!"
      : "";

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 sm:px-6 sm:py-10">
      <h2 className="text-2xl font-bold mb-4 text-center">{quiz.title}</h2>
      <p className="text-gray-700 mb-2 text-center">
        Question {current + 1} of {quiz.questions.length}
      </p>
      <p className="text-xl font-semibold mb-6 text-center">{q.question}</p>

      {/* Options horizontally on md+ */}
      <div className="flex flex-col md:flex-row md:space-x-4 space-y-3 md:space-y-0 justify-center">
     <button
  onClick={() => handleAnswer("correct")}
  className={`flex-1 px-4 py-3 rounded-lg border text-lg font-medium transition-colors duration-300
    ${
      selected === "correct"
        ? "bg-green-600 text-white border-green-600"
        : selected === "wrong"
        ? "opacity-50 cursor-not-allowed text-gray-900"
        : "bg-white hover:bg-green-50 border-gray-300 text-gray-900"
    }`}
>
  {q.correctOption || "Option A"}
</button>

<button
  onClick={() => handleAnswer("wrong")}
  className={`flex-1 px-4 py-3 rounded-lg border text-lg font-medium transition-colors duration-300
    ${
      selected === "wrong"
        ? "bg-red-600 text-white border-red-600"
        : selected === "correct"
        ? "opacity-50 cursor-not-allowed text-gray-900"
        : "bg-white hover:bg-red-50 border-gray-300 text-gray-900"
    }`}
>
  {q.wrongOption || "Option B"}
</button>

      </div>

      {/* Animated explanation */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`mt-6 p-4 rounded-lg text-center text-lg font-medium ${
              selected === "correct" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex justify-end">
        {current < quiz.questions.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={!selected}
            className="min-h-11 w-full rounded-md bg-[#00E6E6] px-6 py-3 font-semibold text-black shadow-lg transition hover:bg-[#00FFFF] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Next Question
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!selected || isSubmitting}
            className="min-h-11 w-full rounded-md bg-[#FF6F61] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#E85B50] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {isSubmitting ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}
