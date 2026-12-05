const express = require("express");
const router = express.Router();
const Machine = require("../models/Machine");
const Farmer = require("../models/Farmer");

/* ADD / UPDATE MACHINE */
router.post("/add", async (req, res) => {
  const { farmerId, machineName, machineType, count } = req.body;

  if (!farmerId || !machineName || !machineType || !count) {
    return res.status(400).json({ error: "Missing fields" });
  }

  let machine = await Machine.findOne({ farmerId, machineName });

  if (machine) {
    machine.count = count;
    await machine.save();
  } else {
    machine = await Machine.create({
      farmerId,
      machineName,
      machineType,
      count
    });
  }

  await Farmer.findOneAndUpdate(
    { farmerId },
    { machineryCompleted: true }
  );

  res.json(machine);
});

/* GET MACHINES BY FARMER */
router.get("/:farmerId", async (req, res) => {
  const machines = await Machine.find({
    farmerId: req.params.farmerId
  });
  res.json(machines);
});

/* DELETE MACHINE */
router.delete("/delete/:id", async (req, res) => {
  await Machine.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
