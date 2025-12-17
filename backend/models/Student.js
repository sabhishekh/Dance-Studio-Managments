const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Student",
  new mongoose.Schema({
    name: String,
    age: Number,
    danceStyle: String,
    batch: String
  })
);
