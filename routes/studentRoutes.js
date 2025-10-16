const express = require("express");
const router = express.Router();
const Student = require("../models/student");

//Get all students (Fetch all)
router.get("/", async (req, res) => {
  try {
    console.log(Student);
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//create a new student
router.post("/", async (req, res) => {
  const { name, email, age, year } = req.body;
  try {
    const student = new Student({ name, email, age, year });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//Update Student by id
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//Delete student by id
router.delete("/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted Successfully, Adios" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
