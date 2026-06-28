const { body } = require("express-validator");

exports.gameValidation = [
  body("title").notEmpty().withMessage("Title is required"),
  body("genre").notEmpty().withMessage("Genre is required"),
  body("rating")
    .optional()
    .isNumeric()
    .withMessage("Rating must be a number"),
];