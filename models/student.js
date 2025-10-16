const mongoose = require("mongoose");

//Define Schema (rules to follow when creating collections/tables in the DB)
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number },
    year: { type: Number },
  },
  { timestamps: true }
);

//Create the model (represents collections aka tables)
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
