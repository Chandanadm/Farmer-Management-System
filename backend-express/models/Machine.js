const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema({
  farmerId: { type: String, required: true },

  machineName: {
    type: String,
    required: true
  },

  machineType: {
    type: String,
    required: true
  },

  count: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Machine", machineSchema);
