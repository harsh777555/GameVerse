const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  createGame,
  getGames,
  getGame,
  updateGame,
  deleteGame,
} = require("../controllers/gameController");

// Create Game + Upload Image
router.post(
  "/",
  auth,
  upload.single("image"),
  createGame
);

// Get All Games
router.get("/", getGames);

// Get Single Game
router.get("/:id", getGame);

// Update Game
router.put("/:id", auth, updateGame);

// Delete Game
router.delete("/:id", auth, deleteGame);

module.exports = router;