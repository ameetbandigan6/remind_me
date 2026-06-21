import React, { useState } from "react";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
  Divider,
  Button,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PolicyIcon from "@mui/icons-material/Policy";
import LogoutIcon from "@mui/icons-material/Logout";

const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);

  const handleNotificationsToggle = () => {
    setNotifications(!notifications);
    alert(`Notifications ${!notifications ? "Enabled" : "Disabled"}`);
  };

  const openPrivacyPolicy = () => {
    window.open("https://your-privacy-policy-link.com", "_blank"); // replace with real link
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Settings
      </Typography>

      <List>
        {/* Notifications */}
        <ListItem>
          <ListItemIcon>
            <NotificationsIcon />
          </ListItemIcon>
          <ListItemText primary="Notifications" />
          <Switch
            edge="end"
            checked={notifications}
            onChange={handleNotificationsToggle}
          />
        </ListItem>
        <Divider />

        {/*  Privacy Policy */}
        <ListItem button onClick={openPrivacyPolicy}>
          <ListItemIcon>
            <PolicyIcon />
          </ListItemIcon>
          <ListItemText primary="Privacy Policy" />
        </ListItem>
        <Divider />

        {/*  Logout (inside list) */}
        <ListItem button onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>

      {/*  Optional Logout button at bottom */}
      <Button
        variant="contained"
        color="error"
        fullWidth
        sx={{ mt: 3, borderRadius: 2 }}
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Container>
  );
};

export default SettingsPage;
