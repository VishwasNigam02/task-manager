import { useState } from "react";
import {
  createTask,
  deleteTask,
  downloadTaskFile,
  markTaskAsDone,
  updateTask,
} from "../services";
import { buildTaskFormData, saveBlob, toInputDate, validateTask } from "../utils";

const emptyForm = { title: "", description: "", deadline: "" };

// Holds the modal state and every task action. refreshTasks comes from useTask.
const useTaskManager = (refreshTasks) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // null = adding a new task
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const openAddModal = () => {
    setEditingTask(null);
    setForm(emptyForm);
    setFile(null);
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description,
      deadline: toInputDate(task.deadline),
    });
    setFile(null);
    setErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (!saving) setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (selected) => {
    if (selected && selected.type !== "application/pdf") {
      setErrors((prev) => ({ ...prev, file: "Only PDF files are allowed" }));
      return;
    }
    setErrors((prev) => ({ ...prev, file: undefined }));
    setFile(selected);
  };

  const handleSave = async () => {
    const validation = validateTask(form);
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }
    setSaving(true);
    try {
      const formData = buildTaskFormData(form, file);
      if (editingTask) await updateTask(editingTask._id, formData);
      else await createTask(formData);
      setIsModalOpen(false);
      await refreshTasks();
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || "Could not save the task" });
    } finally {
      setSaving(false);
    }
  };

  const runAction = async (action) => {
    try {
      setActionError("");
      await action();
      await refreshTasks();
    } catch (err) {
      setActionError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleMarkAsDone = (id) => runAction(() => markTaskAsDone(id));

  const handleDelete = (id) => runAction(() => deleteTask(id));

  const handleDownload = async (task) => {
    try {
      const blob = await downloadTaskFile(task._id);
      saveBlob(blob, task.linkedFile?.fileName);
    } catch (err) {
      setActionError("Could not download the file");
    }
  };

  return {
    isModalOpen,
    isEditing: Boolean(editingTask),
    form,
    file,
    errors,
    saving,
    actionError,
    setActionError,
    openAddModal,
    openEditModal,
    closeModal,
    handleChange,
    handleFileChange,
    handleSave,
    handleMarkAsDone,
    handleDelete,
    handleDownload,
  };
};

export default useTaskManager;
