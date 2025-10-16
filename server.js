const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

//load dotenv
dotenv.config();

const PORT = process.env.PORT || 5000;


const app = express();

//Middleware: parse JSON
app.use(express.json());

//Connect DB
connectDB();

//Routes
app.use("/students", require("./routes/studentRoutes"));

//Default Route "Home Page"
app.get("/", (req, res) => {
  res.send("Hello, Express.js!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
