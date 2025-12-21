"use client";
import { createQuizAction } from "@/db/queries";
import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  level: "beginner" | "intermediate" | "pro";
  topic: string;
};

export default function CreateQuiz() {
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([
    {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
      level: "beginner",
      topic: "",
    },
  ]);

  const updateQuestion = (index: number, value: string) => {
    const updated = [...quizzes];
    updated[index].question = value;
    setQuizzes(updated);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...quizzes];
    updated[qIndex].options[oIndex] = value;
    setQuizzes(updated);
  };

  const setCorrectAnswer = (qIndex: number, option: string) => {
    const updated = [...quizzes];
    updated[qIndex].correctAnswer = option;
    setQuizzes(updated);
  };

  const updateLevel = (
    qIndex: number,
    level: "beginner" | "intermediate" | "pro"
  ) => {
    const updated = [...quizzes];
    updated[qIndex].level = level;
    setQuizzes(updated);
  };

  const updateTopic = (qIndex: number, value: string) => {
    const updated = [...quizzes];
    updated[qIndex].topic = value;
    setQuizzes(updated);
  };

  const addQuestion = () => {
    setQuizzes([
      ...quizzes,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: "",
        level: "beginner",
        topic: "",
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuizzes(quizzes.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      // basic validation (UI-level)
      quizzes.forEach((q, i) => {
        if (!q.question.trim()) throw new Error(`Question ${i + 1} is empty`);
        if (!q.topic.trim())
          throw new Error(`Topic missing in question ${i + 1}`);
        if (q.options.some((o) => !o.trim()))
          throw new Error(`All 4 options required (Q${i + 1})`);
        if (!q.correctAnswer)
          throw new Error(`Correct answer missing (Q${i + 1})`);
      });
      const res = await createQuizAction(quizzes);

      if (!res.success) {
        throw new Error(res.message || "Failed to save quiz");
      }

      alert(`✅ ${res.count} questions saved successfully`);

      // reset form
      setQuizzes([
        {
          question: "",
          options: ["", "", "", ""],
          correctAnswer: "",
          level: "beginner",
          topic: "",
        },
      ]);
      console.log("Final Quiz Payload (Model Safe):", quizzes);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <Card className="max-w-4xl ">
      <CardHeader className="text-2xl font-bold mb-6">Create Quiz</CardHeader>

      <CardContent className="">
        {quizzes.map((quiz, qIndex) => (
          <div key={qIndex} className="flex flex-col gap-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold">Question {qIndex + 1}</h2>
              {quizzes.length > 1 && (
                <Button
                  onClick={() => removeQuestion(qIndex)}
                  variant="secondary"
                >
                  Remove
                </Button>
              )}
            </div>

            {/* Question */}
            <Input
              type="text"
              placeholder="Enter question"
              value={quiz.question}
              onChange={(e) => updateQuestion(qIndex, e.target.value)}
            />

            {/* Topic */}
            <Input
              type="text"
              placeholder="Topic (required)"
              value={quiz.topic}
              onChange={(e) => updateTopic(qIndex, e.target.value)}
            />

            {/* Level */}
            <Select
              value={quiz.level}
              onValueChange={(value) =>
                updateLevel(qIndex, value as QuizQuestion["level"])
              }
            >
              <SelectTrigger className="w-full mb-4">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
              </SelectContent>
            </Select>

            {/* Options (exactly 4) */}
            <div className="space-y-2 grid grid-cols-2 gap-4">
              {quiz.options.map((option, oIndex) => (
                <div key={oIndex} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder={`Option ${oIndex + 1}`}
                    value={option}
                    onChange={(e) =>
                      updateOption(qIndex, oIndex, e.target.value)
                    }
                  />

                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={quiz.correctAnswer === option}
                    onChange={() => setCorrectAnswer(qIndex, option)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>

      <CardFooter className="flex justify-between mt-6">
        <button onClick={addQuestion} className="px-4 py-2 border rounded">
          + Add Question
        </button>

        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Save Quiz
        </button>
      </CardFooter>
    </Card>
  );
}
