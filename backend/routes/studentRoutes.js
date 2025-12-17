const router = require("express").Router();
const Student = require("../models/Student");

router.post("/", async (req, res) => {
  res.json(await Student.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Student.find());
});

router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});
router.put("/:id", async (req, res) => {
  const updatedStudent = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedStudent);
});


module.exports = router;
