const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Text = require("./models/Text");

const app = express();
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/langdb")
  .then(() => console.log("MongoDB connected"));

app.get("/text", async (req, res) => {
  const lang = req.query.lang || "en";
  const data = await Text.find();

  let result = {};
  data.forEach(item => {
    result[item.name] = item[lang];
  });

  res.json(result);
});

app.listen(5000, () => console.log("Server running on 5000"));
