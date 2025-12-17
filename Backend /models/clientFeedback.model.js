const mongoose = require("mongoose");

const responseSchema = new mongoose.Schema({
  question: String,
  rating: String,
  comment: String,

  leaderSuggestion: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
  },
});

const clientFeedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    person: {
      name: String,
      department: String,
      post: String,
    },

    responses: [responseSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ClientFeedback", clientFeedbackSchema);
