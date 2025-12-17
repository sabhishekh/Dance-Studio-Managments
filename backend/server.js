const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
const classRoutes = require("./routes/classRoutes");
app.use("/api/classes", classRoutes);
const scheduleRoutes = require("./routes/scheduleRoutes");
app.use("/api/schedules", scheduleRoutes);


app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/instructors", require("./routes/instructorRoutes"));

app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));



app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
