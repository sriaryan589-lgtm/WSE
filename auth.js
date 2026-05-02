const express = require("express");
const router = express.Router();
const User = require("../models/User");

// REGISTER (with security answer)
router.post("/register", async (req, res) => {
  const { username, password, securityAnswer } = req.body;

  const exists = await User.findOne({ username });
  if (exists) return res.json({ success: false });

  await new User({
    username,
    password,
    securityAnswer,
    role: "user"
  }).save();

  res.json({ success: true });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) return res.json({ success: false });

  res.json({ success: true, role: user.role });
});

// FORGOT PASSWORD VERIFY USER
router.post("/verify-user", async (req, res) => {
  const { username, securityAnswer } = req.body;

  const user = await User.findOne({ username, securityAnswer });

  if (!user) return res.json({ success: false });

  res.json({ success: true });
});

// RESET PASSWORD
router.post("/reset-password", async (req, res) => {
  const { username, newPassword } = req.body;

  await User.findOneAndUpdate(
    { username },
    { password: newPassword }
  );

  res.json({ success: true });
});

module.exports = router;