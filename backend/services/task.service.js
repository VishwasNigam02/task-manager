const Task = require("../models/task.model");

// Never send the PDF bytes in the list; the table only needs to know whether a file exists.
const getAllTasks = () =>
  Task.find().select("-linkedFile.data").sort({ createdOn: -1 });

const getTaskById = (id) => Task.findById(id).select("-linkedFile.data");

const getTaskFile = async (id) => {
  const task = await Task.findById(id).select("linkedFile");
  return task && task.linkedFile && task.linkedFile.data ? task.linkedFile : null;
};

const createTask = async (data, file) => {
  const task = new Task({ ...data });
  if (file) task.linkedFile = toLinkedFile(file);
  await task.save();
  return getTaskById(task._id);
};

const updateTask = async (id, data, file) => {
  const update = {};
  ["title", "description", "deadline", "status"].forEach((key) => {
    if (data[key] !== undefined) update[key] = data[key];
  });
  if (file) update.linkedFile = toLinkedFile(file);
  return Task.findByIdAndUpdate(id, update, { new: true, runValidators: true }).select(
    "-linkedFile.data"
  );
};

const markAsDone = (id) =>
  Task.findByIdAndUpdate(id, { status: "DONE" }, { new: true }).select("-linkedFile.data");

const deleteTask = (id) => Task.findByIdAndDelete(id);

const toLinkedFile = (file) => ({
  data: file.buffer,
  contentType: file.mimetype,
  fileName: file.originalname,
});

module.exports = {
  getAllTasks,
  getTaskById,
  getTaskFile,
  createTask,
  updateTask,
  markAsDone,
  deleteTask,
};
