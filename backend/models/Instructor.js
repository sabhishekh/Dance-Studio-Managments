const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Instructor",
  new mongoose.Schema({
    name: String,
    specialization: String,
    phone: String
  })
);
