const User = require("../models/User");

const isAuthenticated = async (req, res, next) => {
  try {
    if (!req.session.userId) {
      return res.redirect("/login");
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
      req.session.destroy(() => {
        return res.redirect("/login");
      });
      return;
    }

    req.user = user;
    next();

  } catch (error) {
    console.error("Authentication Error:", error.message);
    res.status(500).send("Authentication failed.");
  }
};

module.exports = isAuthenticated;
