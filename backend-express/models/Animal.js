const mongoose = require("mongoose");

const animalSchema = new mongoose.Schema({
  farmerId: {
    type: String,
    required: true
  },

  animalType: {
    type: String,
    required: true
  },

  breed: {
    type: String
  },

  count: {
    type: Number,
    required: true
  },

  vaccinated: {
    type: String,
    default: "No"
  },

  vaccinationDate: {
    type: String,
    default: null
  },

  /* PRODUCTION */
  milkPerDay: {
    type: Number,
    default: 0
  },

  eggsPerDay: {
    type: Number,
    default: 0
  },

  /* 💰 INCOME (ADDED NOW) */
  milkPrice: {
    type: Number,
    default: 0
  },

  eggPrice: {
    type: Number,
    default: 0
  },

  dailyIncome: {
    type: Number,
    default: 0
  },

  monthlyIncome: {
    type: Number,
    default: 0
  },

  yearlyIncome: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("Animal", animalSchema);
