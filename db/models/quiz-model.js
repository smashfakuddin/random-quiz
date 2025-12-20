import mongoose from "mongoose";

const quizSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },

    options: {
      type: [String],
      validate: {
        validator: function (v) {
          return v.length === 4;
        },
        message: "Exactly 4 options are required",
      },
      required: true,
    },

    correctAnswer: {
      type: String,
      required: true,
    },

    level: {
      type: String,
      enum: ["beginner", "intermediate", "pro"],
      default: "beginner",
    },

    topic: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Quiz || mongoose.model("Quiz", quizSchema);
