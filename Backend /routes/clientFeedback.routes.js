const express = require("express");
const ClientFeedback = require("../models/clientFeedback.model");

const router = express.Router();

/**
 * Client submits feedback (ONLY ONCE)
 */
router.post("/client-feedback", async (req, res) => {
  try {
    const { userId } = req.body;

    // ❗ Prevent duplicate submission
    const alreadySubmitted = await ClientFeedback.findOne({ userId });
    if (alreadySubmitted) {
      return res.status(400).json({
        message: "You have already submitted feedback",
      });
    }

    const feedback = new ClientFeedback(req.body);
    await feedback.save();

    res.status(201).json({
      message: "Feedback submitted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to submit feedback",
    });
  }
});

/**
 * Client fetches their own feedback (with leader suggestion)
 */
router.get("/client-feedback/:userId", async (req, res) => {
  try {
    const feedback = await ClientFeedback.findOne({
      userId: req.params.userId,
    });

    if (!feedback) {
      return res.status(404).json({
        message: "Feedback not found",
      });
    }

    res.json(feedback);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch feedback",
    });
  }
});

module.exports = router;
