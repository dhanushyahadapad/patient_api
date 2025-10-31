const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  contact: {
    type: Number
  },
  medicalHistory: {
    type: [String]
  }
});

const Patient = mongoose.model("Patient", patientSchema);
module.exports = Patient;