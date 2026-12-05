const express = require("express");
const router = express.Router();
const Farmer = require("../models/Farmer");

/* ============================
   REGISTER FARMER
============================ */
router.post("/register", async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    res.status(201).json(farmer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* ============================
   ADMIN – PAGED FARMERS (NEW)
   MUST BE ABOVE /:farmerId
============================ */
router.get("/paged", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const status = req.query.status;
    const query = status ? { status } : {};

    const farmers = await Farmer.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Farmer.countDocuments(query);

    res.json({
      farmers,
      totalPages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ============================
   ADMIN – GET ALL FARMERS
============================ */
router.get("/all", async (req, res) => {
  const farmers = await Farmer.find();
  res.json(farmers);
});

/* ============================
   GET FARMER BY FARMER ID
   ⚠️ KEEP THIS AT BOTTOM
============================ */
router.get("/:farmerId", async (req, res) => {
  const farmer = await Farmer.findOne({
    farmerId: req.params.farmerId
  });
  res.json(farmer);
});

/* ============================
   UPDATE STATUS
============================ */
router.put("/status/:id", async (req, res) => {
  await Farmer.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.json({ success: true });
});

/* ============================
   DELETE FARMER
============================ */
router.delete("/:id", async (req, res) => {
  await Farmer.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
