const Territory = require("../models/Territory");
const User = require("../models/User");
const { pathDistanceMeters, polygonAreaMeters } = require("../utils/geo");

const createTerritory = async (req, res, next) => {
  try {
    const { coordinates } = req.body;
    if (!Array.isArray(coordinates) || coordinates.length < 4) {
      return res.status(400).json({ message: "Invalid coordinates" });
    }
    const distance = pathDistanceMeters(coordinates);
    const area = polygonAreaMeters(coordinates);
    if (area <= 0 || distance <= 0) {
      return res.status(400).json({ message: "Invalid territory" });
    }
    const territory = await Territory.create({
      userId: req.user.id,
      coordinates,
      area,
      distance
    });
    await User.findByIdAndUpdate(req.user.id, {
      $inc: {
        totalDistance: distance,
        totalArea: area,
        totalCaptures: 1
      }
    });
    return res.status(201).json(territory);
  } catch (err) {
    return next(err);
  }
};

const getAllTerritories = async (req, res, next) => {
  try {
    const territories = await Territory.find()
      .populate("userId", "username")
      .sort({ createdAt: -1 });
    return res.json(territories);
  } catch (err) {
    return next(err);
  }
};

const getMyTerritories = async (req, res, next) => {
  try {
    const territories = await Territory.find({ userId: req.user.id }).sort({
      createdAt: -1
    });
    return res.json(territories);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createTerritory,
  getAllTerritories,
  getMyTerritories
};
