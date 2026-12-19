import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import useTask from "../hooks/useTask";
import useTaskManager from "../hooks/useTaskManager";
import LoadingIndicator from "./LoadingIndicator";
import TaskModal from "./TaskModal";
import TaskTable from "./TaskTable";

const TaskManager = () => {
  const { tasks, loading, error, refreshTasks } = useTask();
  const manager = useTaskManager(refreshTasks);

  const renderContent = () => {
    if (loading) return <LoadingIndicator />;
    if (error) return <Alert severity="error" sx={{ maxWidth: 900, mx: "auto", mt: 2 }}>{error}</Alert>;
    if (!tasks.length)
      return (
        <Typography variant="h6" align="center" sx={{ mt: 16 }}>
          No tasks found!
        </Typography>
      );
    return (
      <TaskTable
        tasks={tasks}
        onMarkAsDone={manager.handleMarkAsDone}
        onEdit={manager.openEditModal}
        onDelete={manager.handleDelete}
        onDownload={manager.handleDownload}
      />
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {manager.actionError && (
        <Alert
          severity="error"
          onClose={() => manager.setActionError("")}
          sx={{ maxWidth: 900, mx: "auto", mb: 1 }}
        >
          {manager.actionError}
        </Alert>
      )}
      {renderContent()}
      <Fab
        color="primary"
        aria-label="Add Task"
        onClick={manager.openAddModal}
        sx={{ position: "fixed", bottom: 24, right: 24 }}
      >
        <AddIcon />
      </Fab>
      <TaskModal
        open={manager.isModalOpen}
        isEditing={manager.isEditing}
        form={manager.form}
        file={manager.file}
        errors={manager.errors}
        saving={manager.saving}
        onChange={manager.handleChange}
        onFileChange={manager.handleFileChange}
        onClose={manager.closeModal}
        onSave={manager.handleSave}
      />
    </Box>
  );
};

export default TaskManager;
