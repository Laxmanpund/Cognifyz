const express = require("express");
const router = express.Router();

const isAuthenticated = require("../middleware/authMiddleware");

// PROTECTED DASHBOARD
router.get("/", isAuthenticated, (req, res) => {
  res.render("dashboard", {
    user: req.user
  });
});

// PROTECTED API
router.get("/api/profile", isAuthenticated, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
});

module.exports = router;
