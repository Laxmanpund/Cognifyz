const express = require("express");
const router = express.Router();
const User = require("../models/User");

// REGISTER PAGE
router.get("/register", (req, res) => {
  res.render("register", { error: null });
});

// REGISTER USER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).render("register", {
        error: "All fields are required."
      });
    }

    if (password.length < 6) {
      return res.status(400).render("register", {
        error: "Password must be at least 6 characters."
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).render("register", {
        error: "Passwords do not match."
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).render("register", {
        error: "Email is already registered."
      });
    }

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.redirect("/login");

  } catch (error) {
    console.error("Registration Error:", error.message);

    res.status(500).render("register", {
      error: "Registration failed. Please try again."
    });
  }
});

// LOGIN PAGE
router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

// LOGIN USER
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render("login", {
        error: "Email and password are required."
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).render("login", {
        error: "Invalid email or password."
      });
    }

    req.session.userId = user._id.toString();

    res.redirect("/dashboard");

  } catch (error) {
    console.error("Login Error:", error.message);

    res.status(500).render("login", {
      error: "Login failed. Please try again."
    });
  }
});

// LOGOUT USER
router.post("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send("Unable to logout.");
    }

    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
});

module.exports = router;
