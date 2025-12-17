const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

const registerController = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    let user = await User.findOne({ email });

    // 🔁 EXISTING BUT NOT VERIFIED → RESEND
    if (user && !user.isVerified) {
      const token = crypto.randomBytes(32).toString("hex");

      user.emailVerificationToken = token;
      user.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000;
      await user.save();

      // ✅ SEND EMAIL IN BACKGROUND
      sendEmail(
        email,
        "Verify your email",
        `<a href="http://localhost:5173/verify-email/${token}">
          Verify Email
        </a>`
      ).catch(console.error);

      // ⚡ RESPOND IMMEDIATELY
      return res.json({
        message: "Verification email resent. Check Gmail.",
      });
    }

    // Already verified user
    if (user) {
      return res.status(409).json({
        message: "User already exists. Please login.",
      });
    }

    // ✅ NEW USER
    const hashedPassword = await bcrypt.hash(password, 10);
    const token = crypto.randomBytes(32).toString("hex");

    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      isVerified: false,
      emailVerificationToken: token,
      emailVerificationExpires: Date.now() + 24 * 60 * 60 * 1000,
    });

    // ✅ SEND EMAIL IN BACKGROUND (NO AWAIT)
    sendEmail(
      email,
      "Verify your email",
      `<a href="http://localhost:5173/verify-email/${token}">
        Verify Email
      </a>`
    ).catch(console.error);

    // ⚡ IMMEDIATE RESPONSE
    res.status(201).json({
      message: "Registered successfully. Check Gmail to verify.",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = registerController;
