const express = require("express");
const { body } = require("express-validator");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { getProfile, updateProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/me", auth, getProfile);

router.put(
  "/me",
  auth,
  [
    body("username").optional().trim().isLength({ min: 3, max: 20 }),
    body("email").optional().isEmail().normalizeEmail()
  ],
  validate,
  updateProfile
);

module.exports = router;
