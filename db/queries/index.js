"use server";
import dbConnect from "../dbconnect";
import Quiz from "../models/quiz-model";

export async function getRandomQuizzes(limit = 10, level) {
  await dbConnect();
  try {
    const quizzes = await Quiz.aggregate([{ $sample: { size: limit } }]);

    return quizzes;
  } catch (error) {
    console.error("Error fetching random quizzes:", error);
    throw error;
  }
}

export async function createQuizAction(quizzes) {
  try {
    await dbConnect();

    // insert many questions at once
    const result = await Quiz.insertMany(quizzes);

    return {
      success: true,
      count: result.length,
    };
  } catch (error) {
    console.error("Quiz save error:", error);
    return {
      success: false,
      message: error.message,
    };
  }
}
