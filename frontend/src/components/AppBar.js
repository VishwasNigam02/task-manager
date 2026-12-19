import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

const AppBar = () => (
  <MuiAppBar position="static">
    <Toolbar variant="dense">
      <Typography variant="h6" component="div">
        Task Manager
      </Typography>
    </Toolbar>
  </MuiAppBar>
);

export default AppBar;
