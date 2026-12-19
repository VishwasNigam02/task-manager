const taskService = require("../services/task.service");

const notFound = (res) => res.status(404).json({ message: "Task not found" });

const getTasks = async (req, res, next) => {
  try {
    res.json(await taskService.getAllTasks());
  } catch (err) {
    next(err);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    task ? res.json(task) : notFound(res);
  } catch (err) {
    next(err);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, deadline } = req.body;
    if (!title || !description || !deadline) {
      return res.status(400).json({ message: "title, description and deadline are required" });
    }
    const task = await taskService.createTask({ title, description, deadline }, req.file);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body, req.file);
    task ? res.json(task) : notFound(res);
  } catch (err) {
    next(err);
  }
};

const markTaskAsDone = async (req, res, next) => {
  try {
    const task = await taskService.markAsDone(req.params.id);
    task ? res.json(task) : notFound(res);
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await taskService.deleteTask(req.params.id);
    task ? res.status(204).send() : notFound(res);
  } catch (err) {
    next(err);
  }
};

const downloadFile = async (req, res, next) => {
  try {
    const file = await taskService.getTaskFile(req.params.id);
    if (!file) return res.status(404).json({ message: "No file linked to this task" });
    res.set({
      "Content-Type": file.contentType,
      "Content-Disposition": `attachment; filename="${file.fileName}"`,
    });
    res.send(file.data);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  markTaskAsDone,
  deleteTask,
  downloadFile,
};
