const express = require("express");
const Farmer = require("../models/Farmer");
const Land = require("../models/Land");
const Animal = require("../models/Animal");
const Machine = require("../models/Machine");

const router = express.Router();

/* ✅ FULL FARMER REPORT */
router.get("/:farmerId", async (req, res) => {
  try {
    const { farmerId } = req.params;

    const farmer = await Farmer.findOne({ farmerId });
    const lands = await Land.find({ farmerId });
    const animals = await Animal.find({ farmerId });

    // ✅ IMPORTANT FIX
    const machines = await Machine.find({ farmerId });

    res.json({
      farmer,
      lands,
      animals,
      machines   // ✅ ARRAY
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
