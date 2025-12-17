const express = require("express");
const router = express.Router();
const Schedule = require("../models/Schedule");

// CREATE
router.post("/", async (req, res) => {
  try {
    res.json(await Schedule.create(req.body));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate("class", "title")
      .populate("instructor", "name");
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    res.json(
      await Schedule.findByIdAndUpdate(req.params.id, req.body, { new: true })
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: "Schedule deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
