const express = require("express");
const ClientFeedback = require("../models/clientFeedback.model");

const router = express.Router();

/**
 * Leader: get all client feedbacks
 */
router.get("/leader/feedbacks", async (req, res) => {
  try {
    const feedbacks = await ClientFeedback.find().sort({
      createdAt: -1,
    });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch feedbacks",
    });
  }
});

/**
 * Leader: get single client feedback
 */
router.get("/leader/feedbacks/:id", async (req, res) => {
  try {
    const feedback = await ClientFeedback.findById(req.params.id);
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

/**
 * Leader: update suggestion & status
 */
router.put(
  "/leader/feedbacks/:feedbackId/response/:index",
  async (req, res) => {
    try {
      const { feedbackId, index } = req.params;
      const { leaderSuggestion, status } = req.body;

      const feedback = await ClientFeedback.findById(feedbackId);
      if (!feedback) {
        return res.status(404).json({
          message: "Feedback not found",
        });
      }

      feedback.responses[index].leaderSuggestion = leaderSuggestion;
      feedback.responses[index].status = status;

      await feedback.save();

      res.json({
        message: "Response updated successfully",
      });
    } catch (error) {
      res.status(500).json({
        message: "Update failed",
      });
    }
  }
);

module.exports = router;
