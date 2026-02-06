const User = require("../models/User");
const PasswordResetToken = require("../models/PasswordResetToken");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const ActivationToken = require("../models/ActivationToken");

/* =========================
   REGISTER
   ========================= */
exports.register = async (req, res) => {
  try {
    const { email, firstName, lastName, password } = req.body;

    // 🔹 OFFLINE MODE
    if (!process.env.MONGO_URI) {
      console.log(
        "Activation link: http://localhost:3000/activate/offline-activation-token"
      );

      return res.json({
        message: "Registered (offline mode). Activation link printed in console.",
      });
    }

    // 🔹 ONLINE MODE (MongoDB)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    await User.create({
      email,
      firstName,
      lastName,
      password: hashed,
      isActive: false,
    });

    const token = crypto.randomBytes(32).toString("hex");

    await ActivationToken.create({
      email,
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      used: false,
    });

    console.log(`Activation link: http://localhost:3000/activate/${token}`);

    res.json({ message: "Registered. Activate account via link." });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ message: "Registration failed" });
  }
};



/* =========================
   LOGIN
   ========================= */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.isActive) {
      return res.status(401).json({ message: "Account not active" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "hackathon_secret",
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

/* =========================
   FORGOT PASSWORD
   ========================= */
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // 🔹 OFFLINE MODE (no MongoDB yet)
    if (!process.env.MONGO_URI) {
      const token = "offline-reset-token-123";
      console.log(
        `Password reset link: http://localhost:3000/reset-password/${token}`
      );

      return res.json({
        message: "Reset link generated (offline mode)",
      });
    }

    // 🔹 ONLINE MODE (MongoDB Atlas – later)
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Email not found" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    await PasswordResetToken.create({
      email,
      token,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      used: false,
    });

    console.log(
      `Password reset link: http://localhost:3000/reset-password/${token}`
    );

    res.json({ message: "Reset link sent" });
  } catch (err) {
    console.error("Forgot password error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};


/* =========================
   RESET PASSWORD
   ========================= */
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    const resetToken = await PasswordResetToken.findOne({
      token,
      used: false,
      expiresAt: { $gt: new Date() },
    });

    if (!resetToken) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.updateOne(
      { email: resetToken.email },
      { password: hashed }
    );

    // deactivate token
    resetToken.used = true;
    await resetToken.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Reset password failed" });
  }
};
/* =========================
   ACTIVATE ACCOUNT
   ========================= */
exports.activateAccount = async (req, res) => {
  try {
    const { token } = req.params;

    // 🔹 OFFLINE MODE
    if (!process.env.MONGO_URI) {
      console.log("Account activated (offline mode)");
      return res.json({ message: "Account activated successfully" });
    }

    // 🔹 ONLINE MODE (MongoDB)
    const activation = await ActivationToken.findOne({ token });
    if (!activation) {
      return res.status(400).json({ message: "Invalid token" });
    }

    await User.updateOne(
      { email: activation.email },
      { isActive: true }
    );

    await ActivationToken.deleteOne({ token });

    res.json({ message: "Account activated successfully" });
  } catch (err) {
    console.error("Activation error:", err.message);
    res.status(500).json({ message: "Activation failed" });
  }
};

