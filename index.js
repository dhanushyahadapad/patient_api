const express = require("express");
const mongoose = require("mongoose");
const patientRoutes = require("./routes/patientRoutes");

const app = express();
app.use(express.json());
app.use(patientRoutes);

mongoose.connect("mongodb://localhost:27017/hospitalDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(3000, () => console.log("Server running on port 3000"));