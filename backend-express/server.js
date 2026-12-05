const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const farmerRoutes = require("./routes/farmerRoutes");
const landRoutes = require("./routes/landRoutes");
const animalRoutes = require("./routes/animalRoutes");
const machineryRoutes = require("./routes/machineryRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

/* ✅ ROUTE REGISTRATION — ALL CORRECT */
app.use("/api/farmer", farmerRoutes);
app.use("/api/land", landRoutes);
app.use("/api/animal", animalRoutes);
app.use("/api/machinery", machineryRoutes);
app.use("/api/report", reportRoutes);

app.listen(5000, () => console.log("🚀 Server running on 5000"));
