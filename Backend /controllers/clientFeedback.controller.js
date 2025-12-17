const ClientFeedback = require("../models/clientFeedback.model");

exports.submitClientFeedback = async (req, res) => {
  try {
    const { userId, person, responses } = req.body;

    const existing = await ClientFeedback.findOne({ userId });

    if (existing) {
      return res.status(400).json({
        message: "You have already submitted the assessment",
      });
    }

    const feedback = await ClientFeedback.create({
      userId,
      person,
      responses,
    });

    res.status(201).json({
      message: "Assessment submitted successfully",
      feedback,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
