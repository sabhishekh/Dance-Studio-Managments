const express = require("express");
const router = express.Router();
const Class = require("../models/Class");

// CREATE CLASS
router.post("/", async (req, res) => {
  try {
    const { title, instructor, schedule } = req.body;

    if (!title || !instructor || !schedule) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newClass = new Class({ title, instructor, schedule });
    await newClass.save();

    res.status(201).json(newClass);
  } catch (err) {
    console.error("CREATE CLASS ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// GET ALL CLASSES
router.get("/", async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// UPDATE CLASS
router.put("/:id", async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// DELETE CLASS
router.delete("/:id", async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;


