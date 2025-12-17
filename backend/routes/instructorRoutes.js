const router = require("express").Router();
const Instructor = require("../models/Instructor");

router.post("/", async (req, res) => {
  res.json(await Instructor.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Instructor.find());
});

router.put("/:id", async (req, res) => {
  res.json(
    await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
});

router.delete("/:id", async (req, res) => {
  await Instructor.findByIdAndDelete(req.params.id);
  res.json({ message: "Instructor deleted" });
});

module.exports = router;
