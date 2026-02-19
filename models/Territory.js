const mongoose = require("mongoose");

const coordinateSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  { _id: false }
);

const territorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    coordinates: { type: [coordinateSchema], required: true },
    area: { type: Number, required: true },
    distance: { type: Number, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Territory", territorySchema);
