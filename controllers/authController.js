const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const existing = await User.findOne({
      $or: [{ username }, { email }]
    });
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(password, salt);
    const user = await User.create({
      username,
      email,
      password: hash
    });
    const token = createToken(user._id);
    return res.status(201).json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        totalDistance: user.totalDistance,
        totalArea: user.totalArea,
        totalCaptures: user.totalCaptures
      }
    });
  } catch (err) {
    return next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = createToken(user._id);
    return res.json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        totalDistance: user.totalDistance,
        totalArea: user.totalArea,
        totalCaptures: user.totalCaptures
      }
    });
  } catch (err) {
    return next(err);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  register,
  login,
  me
};
