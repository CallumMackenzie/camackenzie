import { AccountTreeOutlined, FolderOutlined } from "@mui/icons-material";
import { AppBar, Box, Container, Toolbar } from "@mui/material";
import { useLocalClock } from "./useLocalClock";

export const NavigationBar = () => {
  const { time } = useLocalClock();

  return (
    <AppBar position="sticky" component="header" className="terminal-nav">
      <Container maxWidth={false}>
        <Toolbar disableGutters>
          <Box className="terminal-nav-location">
            <FolderOutlined aria-hidden="true" fontSize="small" />
            <span>callum mackenzie</span>
            <span className="terminal-nav-separator" aria-hidden="true">•</span>
            <AccountTreeOutlined aria-hidden="true" fontSize="small" className="terminal-branch-icon" />
            <span className="terminal-branch">main</span>
          </Box>
          <Box className="terminal-nav-status">
            <span>tmux</span>
            <span className="terminal-nav-separator" aria-hidden="true">│</span>
            <time aria-label="Local time">{time}</time>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
