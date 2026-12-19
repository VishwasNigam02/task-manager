const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { port, mongoUrl } = require("./config/config");
const taskRoutes = require("./routes/task.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Task Manager API is running"));
app.use("/tasks", taskRoutes);

app.use(errorHandler);

mongoose
  .connect(mongoUrl)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => console.log(`Backend listening on port ${port}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
