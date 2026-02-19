const User = require("../models/User");

const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find()
      .select("username totalArea totalDistance totalCaptures")
      .sort({ totalArea: -1 })
      .limit(10);
    return res.json(users);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getLeaderboard
};
