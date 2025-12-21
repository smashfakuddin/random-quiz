"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { PlusIcon, Loader2 } from "lucide-react";
import { getRandomQuizzes } from "@/db/queries";
import QuizSlider from "./quizz-slider";
import { toast } from "sonner";

export default function QuizStarter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [startQuiz, setStartQuiz] = useState(false);
  const handleStartQuiz = () => {
    setStartQuiz((prev) => !prev);
  };

  const [level, setLevel] = useState<string | null>(searchParams.get("level"));
  const [amount, setAmount] = useState<number>(
    Number(searchParams.get("amount")) || 5
  );
  const [time, setTime] = useState<number | null>(
    Number(searchParams.get("time")) || null
  );
  const [loading, setLoading] = useState(false);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  console.log(quizzes);
  const updateQueryParam = (key: string, value: string | number | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null) params.delete(key);
    else params.set(key, String(value));
    router.replace(`?${params.toString()}`);
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const levelParam = searchParams.get("level") || undefined;
      const amountParam = Number(searchParams.get("amount")) || 5;

      const data = await getRandomQuizzes(amountParam, levelParam);
      if (data.length > 0) {
        toast.success(`Total ${data.length} Quiz Created!!`);
      } else {
        toast.error(`Your Requested Quiz unable to generate`);
      }
      setQuizzes(data);
      setQuizzes(data);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl w-full">
      {startQuiz ? (
        <div className=" ">
          {quizzes.length > 0 && <QuizSlider quizzes={quizzes} />}
        </div>
      ) : (
        <Card className="w-full max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-semibold">
              Generate Quiz
            </CardTitle>
            <CardDescription>
              You can customize your quiz effortlessly
            </CardDescription>
          </CardHeader>

          <CardContent className="flex gap-5">
            {/* Level */}
            <Select
              value={level || undefined}
              onValueChange={(value) => {
                setLevel(value);
                updateQueryParam("level", value);
              }}
            >
              <SelectTrigger className="w-45">
                <SelectValue placeholder="Select Your Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Levels</SelectLabel>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Amount */}
            <Select
              value={String(amount)}
              onValueChange={(value) => {
                const num = Number(value);
                setAmount(num);
                updateQueryParam("amount", num);
              }}
            >
              <SelectTrigger className="w-45">
                <SelectValue placeholder="Amount of Quiz" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Amount</SelectLabel>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="15">15</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="30">30</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Time */}
            <Select
              value={time ? String(time) : undefined}
              onValueChange={(value) => {
                const num = Number(value);
                setTime(num);
                updateQueryParam("time", num);
              }}
            >
              <SelectTrigger className="w-52">
                <SelectValue placeholder="Times You want to Take" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Time</SelectLabel>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="15">15</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="30">30</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </CardContent>
          <CardFooter className="flex-col ">
            {quizzes.length > 0 ? (
              <Button onClick={handleStartQuiz} className="cursor-pointer">Start Quiz</Button>
            ) : (
              <Button
                onClick={handleGenerate}
                disabled={loading}
                className="cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <PlusIcon />
                )}
                Generate Quiz
              </Button>
            )}
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
