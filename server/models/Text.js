const mongoose = require("mongoose");

const textSchema = new mongoose.Schema({
  name: String,
  en: String,
  ta: String
});

module.exports = mongoose.model("Text", textSchema);
