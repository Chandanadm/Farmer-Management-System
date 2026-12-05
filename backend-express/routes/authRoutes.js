const express = require("express");
const router = express.Router();

/* 🔥 HARD TEST REGISTER */
router.post("/register", (req, res) => {
  console.log("🔥 REGISTER ROUTE HIT");
  console.log("BODY:", req.body);

  res.status(200).json({
    farmerId: "FRM_TEST_001",
    message: "Registration working"
  });
});

module.exports = router;
