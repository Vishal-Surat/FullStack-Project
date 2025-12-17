const User = require("../models/User");

const verifyEmailController = async (req, res) => {
  const { token } = req.params;

  const user = await User.findOne({
    emailVerificationToken: token,
    emailVerificationExpires: { $gt: Date.now() },
  });

  if (!user)
    return res
      .status(400)
      .json({ message: "Invalid or expired token" });

  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save();

  res.json({ message: "Email verified successfully" });
};

module.exports = verifyEmailController;
