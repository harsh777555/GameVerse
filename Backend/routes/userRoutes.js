const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const User = require("../models/User");
const Game = require("../models/Game");

// GET PROFILE
router.get("/profile", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  const games = await Game.find({ createdBy: req.user.id });

  res.json({ user, games });
});

module.exports = router;