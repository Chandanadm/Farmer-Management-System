const mongoose = require("mongoose");

const landSchema = new mongoose.Schema({
  farmerId: {
    type: String,
    required: true
  },
  surveyNumber: {
    type: String,
    required: true
  },
  landSize: {
    type: String,
    required: true
  },
  landType: {
    type: String,
    required: true
  },
  soilType: {
    type: String,
    required: true
  },
  irrigation: {
    type: String,
    required: true
  },
  solarPower: String,
  borewell: String,
  month: String,
  season: String,
  crop: String
});

module.exports = mongoose.model("Land", landSchema);
