"use client";
import { useState } from "react";

type Quiz = {
  _id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export default function QuizSlider({ quizzes }: { quizzes: Quiz[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuiz = quizzes[currentIndex];

  const handleOptionChange = (value: string) => {
    if (submitted) return;

    setAnswers((prev) => ({
      ...prev,
      [currentQuiz._id]: value,
    }));
  };

  const calculateScore = () => {
    return quizzes.reduce((score, quiz) => {
      return answers[quiz._id] === quiz.correctAnswer ? score + 1 : score;
    }, 0);
  };

  if (submitted) {
    const score = calculateScore();
    const percentage = Math.round((score / quizzes.length) * 100);

    return (
      <div className="max-w-5xl  h-[70vh] mx-auto p-6 border rounded-lg overflow-scroll">
        <div className=" top-0 mx-auto sticky bg-gray-600" >
          <h2 className="text-2xl font-bold mb-4 text-center">Quiz Summary</h2>

          <p className="text-center mb-6">
            Score:{" "}
            <span className="font-semibold">
              {score} / {quizzes.length}
            </span>{" "}
            ({percentage}%)
          </p>
        </div>

        <div className="space-y-6">
          {quizzes.map((quiz, index) => {
            const userAnswer = answers[quiz._id];
            const isCorrect = userAnswer === quiz.correctAnswer;

            return (
              <div key={quiz._id} className="p-4 border rounded">
                <p className="font-semibold mb-2">
                  {index + 1}. {quiz.question}
                </p>

                <p>
                  Your answer:{" "}
                  <span
                    className={isCorrect ? "text-green-600" : "text-red-600"}
                  >
                    {userAnswer || "Not answered"}
                  </span>
                </p>

                {!isCorrect && (
                  <p className="text-green-600">
                    Correct answer: {quiz.correctAnswer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setCurrentIndex(0);
            setAnswers({});
          }}
          className="mt-6 w-full border py-2 rounded"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl w-full mx-auto p-6 border rounded-lg">
      <h2 className="text-lg font-semibold mb-4">
        {currentIndex + 1}. {currentQuiz.question}
      </h2>

      <div className="space-y-3">
        {currentQuiz.options.map((option, index) => (
          <label key={index} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`quiz-${currentQuiz._id}`}
              value={option}
              checked={answers[currentQuiz._id] === option}
              onChange={() => handleOptionChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => setCurrentIndex((prev) => prev - 1)}
          disabled={currentIndex === 0}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>

        {currentIndex === quizzes.length - 1 ? (
          <button
            onClick={() => setSubmitted(true)}
            disabled={!answers[currentQuiz._id]}
            className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
          >
            Submit / Check Result
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            disabled={!answers[currentQuiz._id]}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
