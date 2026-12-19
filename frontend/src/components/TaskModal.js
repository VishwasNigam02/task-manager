import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import FileUpload from "./FileUpload";

const TaskModal = ({
  open,
  isEditing,
  form,
  file,
  errors,
  saving,
  existingFileName,
  onChange,
  onFileChange,
  onClose,
  onSave,
}) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogContent>
      <Stack spacing={2} sx={{ pt: 1 }}>
        <TextField
          label="Title"
          name="title"
          required
          size="small"
          value={form.title}
          onChange={onChange}
          error={Boolean(errors.title)}
          helperText={errors.title}
        />
        <TextField
          label="Description"
          name="description"
          required
          size="small"
          value={form.description}
          onChange={onChange}
          error={Boolean(errors.description)}
          helperText={errors.description}
        />
        <TextField
          label="Deadline"
          name="deadline"
          type="date"
          required
          size="small"
          value={form.deadline}
          onChange={onChange}
          error={Boolean(errors.deadline)}
          helperText={errors.deadline}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        {!isEditing && (
          <FileUpload
            file={file}
            onFileChange={onFileChange}
            error={errors.file}
            existingFileName={existingFileName}
          />
        )}
        {errors.submit && (
          <Typography variant="body2" color="error">
            {errors.submit}
          </Typography>
        )}
      </Stack>
    </DialogContent>
    <DialogActions sx={{ justifyContent: "space-between", px: 3, pb: 2 }}>
      <Button onClick={onClose} disabled={saving}>
        Cancel
      </Button>
      <Button variant="contained" onClick={onSave} disabled={saving}>
        {isEditing ? "Update" : "Save"}
      </Button>
    </DialogActions>
  </Dialog>
);

export default TaskModal;
