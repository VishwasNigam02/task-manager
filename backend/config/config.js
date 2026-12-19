require("dotenv").config();

module.exports = {
  port: process.env.PORT || 8082,
  mongoUrl: process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/task-manager",
};
