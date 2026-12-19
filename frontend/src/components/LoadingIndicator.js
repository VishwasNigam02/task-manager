import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

const LoadingIndicator = () => (
  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 12, gap: 2 }}>
    <CircularProgress />
    <Typography color="text.secondary">Loading tasks...</Typography>
  </Box>
);

export default LoadingIndicator;
