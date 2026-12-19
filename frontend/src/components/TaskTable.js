import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import EditIcon from "@mui/icons-material/Edit";
import { formatDate, getTaskProgress } from "../utils";

const TaskTable = ({ tasks, onMarkAsDone, onEdit, onDelete, onDownload }) => (
  <TableContainer component={Paper} sx={{ maxWidth: 900, mx: "auto", mt: 2 }}>
    <Table size="small">
      <TableHead>
        <TableRow>
          {["Title", "Description", "Deadline", "Status", "Action"].map((h) => (
            <TableCell key={h} sx={{ fontWeight: 600 }}>
              {h}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task._id}>
            <TableCell>{task.title}</TableCell>
            <TableCell>{task.description}</TableCell>
            <TableCell>
              {formatDate(task.deadline)}
              <Typography variant="caption" component="div" sx={{ fontFamily: "monospace" }}>
                {getTaskProgress(task)}
              </Typography>
            </TableCell>
            <TableCell>
              <Chip
                label={task.status}
                size="small"
                color={task.status === "DONE" ? "success" : "warning"}
              />
            </TableCell>
            <TableCell>
              {task.status === "TODO" && (
                <Tooltip title="Mark as Done">
                  <IconButton color="success" size="small" onClick={() => onMarkAsDone(task._id)}>
                    <CheckCircleIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
              {task.linkedFile?.fileName && (
                <Tooltip title="Download File">
                  <IconButton color="primary" size="small" onClick={() => onDownload(task)}>
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
              <Tooltip title="Edit">
                <IconButton color="secondary" size="small" onClick={() => onEdit(task)}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton color="error" size="small" onClick={() => onDelete(task._id)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default TaskTable;
