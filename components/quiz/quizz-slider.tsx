"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
      <div className="max-w-6xl mx-auto my-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 h-fit sticky top-6">
          <CardHeader>
            <CardTitle className="text-xl text-center font-semibold">
              Quiz Summary
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Your Score</p>
              <p className="text-3xl font-bold">
                {score} / {quizzes.length}
              </p>
              <Badge variant="secondary" className="mt-2">
                {percentage}% Accuracy
              </Badge>
            </div>

            <Separator />

            <div className="text-sm text-muted-foreground">
              Attempted {Object.keys(answers).length} out of {quizzes.length}{" "}
              questions
            </div>

            <Button
              className="w-full mt-4"
              onClick={() => {
                setSubmitted(false);
                setCurrentIndex(0);
                setAnswers({});
              }}
            >
              Retake Quiz
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Answer Review</CardTitle>
          </CardHeader>

          <CardContent>
            <ScrollArea className="h-[60vh] pr-4">
              <div className="space-y-4">
                {quizzes.map((quiz, index) => {
                  const userAnswer = answers[quiz._id];
                  const isCorrect = userAnswer === quiz.correctAnswer;

                  return (
                    <Card key={quiz._id} className="border-muted">
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-medium">
                            {index + 1}. {quiz.question}
                          </p>

                          <Badge
                            variant={isCorrect ? "default" : "destructive"}
                          >
                            {isCorrect ? "Correct" : "Wrong"}
                          </Badge>
                        </div>

                        <p className="text-sm">
                          Your answer:{" "}
                          <span
                            className={
                              isCorrect
                                ? "text-green-600 font-medium"
                                : "text-red-600 font-medium"
                            }
                          >
                            {userAnswer || "Not answered"}
                          </span>
                        </p>

                        {!isCorrect && (
                          <p className="text-sm text-green-600">
                            Correct answer:{" "}
                            <span className="font-medium">
                              {quiz.correctAnswer}
                            </span>
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl my-10 w-full mx-auto p-6 border rounded-lg">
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
        <Button

          onClick={() => setCurrentIndex((prev) => prev - 1)}
          disabled={currentIndex === 0}
          className="cursor-pointer"
        >
         <ChevronLeft/> Previous
        </Button>

        {currentIndex === quizzes.length - 1 ? (
          <Button
            onClick={() => setSubmitted(true)}
            disabled={!answers[currentQuiz._id]}
            className=" cursor-pointer"
          >
            Submit / Check Result
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            disabled={!answers[currentQuiz._id]}
            className="cursor-pointer"
          >
            Next <ChevronRight/>
          </Button>
        )}
      </div>
    </div>
  );
}
