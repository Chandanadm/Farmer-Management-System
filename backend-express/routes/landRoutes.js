const express = require("express");
const Land = require("../models/Land");
const Farmer = require("../models/Farmer");

const router = express.Router();

/* ADD LAND */
router.post("/add", async (req, res) => {
  try {
    const land = new Land(req.body);
    await land.save();

    // mark land completed
    await Farmer.findOneAndUpdate(
      { farmerId: req.body.farmerId },
      { landCompleted: true }
    );

    res.status(201).json(land);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET LAND BY FARMER */
router.get("/:farmerId", async (req, res) => {
  const lands = await Land.find({ farmerId: req.params.farmerId });
  res.json(lands);
});

/* UPDATE LAND */
router.put("/update/:id", async (req, res) => {
  const updated = await Land.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/* DELETE LAND ✅ FIX */
router.delete("/delete/:id", async (req, res) => {
  await Land.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
