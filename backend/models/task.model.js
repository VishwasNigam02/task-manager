const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: { type: String, enum: ["TODO", "DONE"], default: "TODO" },
    // Linked File (optional PDF). The bytes are stored as a Buffer (MongoDB's binary type).
    linkedFile: {
      data: Buffer,
      contentType: String,
      fileName: String,
    },
    deadline: { type: Date, required: true },
  },
  // createdAt = "Created On", generated automatically
  { timestamps: { createdAt: "createdOn", updatedAt: "updatedOn" } }
);

module.exports = mongoose.model("Task", taskSchema);
