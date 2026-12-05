const express = require("express");
const router = express.Router();
const Animal = require("../models/Animal");
const Farmer = require("../models/Farmer");

/* ADD ANIMAL */
router.post("/add", async (req, res) => {
  try {
    const animal = new Animal(req.body);
    const saved = await animal.save();

    // ✅ mark animal completed
    await Farmer.findOneAndUpdate(
      { farmerId: req.body.farmerId },
      { animalCompleted: true }
    );

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* UPDATE ANIMAL */
router.put("/update/:id", async (req, res) => {
  const updated = await Animal.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/* DELETE ANIMAL */
router.delete("/delete/:id", async (req, res) => {
  await Animal.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* GET ANIMALS BY FARMER ID */
router.get("/:farmerId", async (req, res) => {
  const animals = await Animal.find({
    farmerId: req.params.farmerId
  });
  res.json(animals);
});

module.exports = router;
