const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
  farmerId: String,
  name: String,
  age: String,
  district: String,
  taluk: String,
  village: String,
  surveyNumber: String,
  landType: String,
  aadhaar: String,
  username: String,
  password: String,
  status: { type: String, default: "Pending" },

  // ✅ PROGRESS FLAGS
  landCompleted: { type: Boolean, default: false },
  animalCompleted: { type: Boolean, default: false },
  machineryCompleted: { type: Boolean, default: false }
});

module.exports = mongoose.model("Farmer", farmerSchema);
