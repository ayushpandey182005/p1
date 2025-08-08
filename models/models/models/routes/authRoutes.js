const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// Register Route
router.get("/register", (req, res) => res.render("register"));
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  await User.create({ username, email, password });
  res.redirect("/login");
});

// Login Route
router.get("/login", (req, res) => res.render("login"));
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user && (await bcrypt.compare(req.body.password, user.password))) {
    req.session.user = user;
    return res.redirect("/hotels");
  }
  res.redirect("/login");
});

// Logout Route
router.get("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

module.exports = router;

