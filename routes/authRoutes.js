const express = require("express");
const { body } = require("express-validator");
const { register, login, me } = require("../controllers/authController");
const validate = require("../middleware/validate");
const auth = require("../middleware/auth");

const router = express.Router();

router.post(
  "/register",
  [
    body("username").trim().isLength({ min: 3, max: 20 }),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6 })
  ],
  validate,
  register
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").isLength({ min: 6 })],
  validate,
  login
);

router.get("/me", auth, me);

module.exports = router;
