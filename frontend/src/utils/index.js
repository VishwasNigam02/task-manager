// 2024-08-19T00:00:00.000Z -> "19/08/2024"
export const formatDate = (date) => {
  const d = new Date(date);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
};

// Date -> "2024-08-19", the value format of <input type="date">
export const toInputDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

// In Progress until the deadline day ends; after that Achieved if DONE, otherwise Failed.
export const getTaskProgress = (task, now = new Date()) => {
  const endOfDeadline = new Date(task.deadline);
  endOfDeadline.setHours(23, 59, 59, 999);
  if (now <= endOfDeadline) return "In Progress";
  return task.status === "DONE" ? "Achieved" : "Failed";
};

export const buildTaskFormData = ({ title, description, deadline }, file) => {
  const formData = new FormData();
  formData.append("title", title.trim());
  formData.append("description", description.trim());
  formData.append("deadline", deadline);
  if (file) formData.append("file", file);
  return formData;
};

export const validateTask = ({ title, description, deadline }) => {
  const errors = {};
  if (!title.trim()) errors.title = "Title is required";
  if (!description.trim()) errors.description = "Description is required";
  if (!deadline) errors.deadline = "Deadline is required";
  return errors;
};

export const saveBlob = (blob, fileName) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName || "task-file.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
