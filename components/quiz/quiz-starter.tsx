'use client'
import {
  Card,
  CardAction,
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
import { PlusIcon } from "lucide-react";
import { useUpdateQueryParam } from "@/hooks/update-params";

export default function QuizStarter() {
  const updateParam = useUpdateQueryParam();
  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="text-4xl font-semibold">Generate Quiz</CardTitle>
        <CardDescription>
          You can customize your quiz effortlessly
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex gap-6">
            <Select onValueChange={(value) => updateParam("level", value)}>
              <SelectTrigger className="w-[180px]">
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
            <Select onValueChange={(value) => updateParam("amount", value)}>
              <SelectTrigger className="w-[180px]">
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
            <Select onValueChange={(value) => updateParam("time", value)}>
              <SelectTrigger className="w-[200px]">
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
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Generate Quiz <PlusIcon />
        </Button>
      </CardFooter>
    </Card>
  );
}
