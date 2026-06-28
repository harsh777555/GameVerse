const Game = require("../models/Game");


// 🎮 CREATE GAME
exports.createGame = async (req, res) => {
  try {
    const { title, genre, platform, rating, description } = req.body;

    // validation
    if (!title || !genre) {
      return res.status(400).json({
        message: "Title and Genre are required",
      });
    }

    const game = await Game.create({
  title,
  genre,
  platform,
  rating,
  description,

  image: req.file
    ? req.file.filename
    : "",

  createdBy: req.user.id,
});
    res.status(201).json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 📥 GET ALL GAMES (SEARCH + FILTER + SORT)
exports.getGames = async (req, res) => {
  try {
    let filter = {};

    // 🔍 SEARCH (title)
    if (req.query.search) {
      filter.title = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    // 🎯 FILTER (genre)
    if (req.query.genre) {
      filter.genre = req.query.genre;
    }

    // 🎯 FILTER (platform)
    if (req.query.platform) {
      filter.platform = req.query.platform;
    }

    // 📊 SORTING
    const allowedSortFields = ["createdAt", "rating", "title"];
    const sortBy = allowedSortFields.includes(req.query.sort)
      ? req.query.sort
      : "createdAt";

    const games = await Game.find(filter).sort({
      [sortBy]: -1,
    });

    res.json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 📥 GET SINGLE GAME
exports.getGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ✏️ UPDATE GAME
exports.updateGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ❌ DELETE GAME
exports.deleteGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.json({ message: "Game deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};