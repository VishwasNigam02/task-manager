import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import UploadIcon from "@mui/icons-material/Upload";

const FileUpload = ({ file, onFileChange, error, existingFileName }) => (
  <Stack spacing={0.5} alignItems="flex-start">
    <Button variant="contained" component="label" size="small" startIcon={<UploadIcon />}>
      Upload PDF
      <input
        hidden
        type="file"
        accept="application/pdf"
        onChange={(e) => onFileChange(e.target.files[0] || null)}
      />
    </Button>
    {(file || existingFileName) && (
      <Typography variant="caption" color="text.secondary">
        {file ? file.name : `Current file: ${existingFileName}`}
      </Typography>
    )}
    {error && (
      <Typography variant="caption" color="error">
        {error}
      </Typography>
    )}
  </Stack>
);

export default FileUpload;
