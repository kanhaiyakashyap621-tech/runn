const express = require("express");
const { body } = require("express-validator");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const {
  createTerritory,
  getAllTerritories,
  getMyTerritories
} = require("../controllers/territoryController");

const router = express.Router();

router.get("/", getAllTerritories);
router.get("/me", auth, getMyTerritories);

router.post(
  "/",
  auth,
  [
    body("coordinates").isArray({ min: 4 }),
    body("coordinates.*.lat").isFloat({ min: -90, max: 90 }),
    body("coordinates.*.lng").isFloat({ min: -180, max: 180 })
  ],
  validate,
  createTerritory
);

module.exports = router;
