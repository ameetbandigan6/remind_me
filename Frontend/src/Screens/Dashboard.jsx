import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  Chip,
  CssBaseline,
  GlobalStyles,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
  ListItemIcon,
  Skeleton,
  Stack,
  TableSortLabel,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import image1 from "../assets/image.png";
import {
  Dashboard as DashboardIcon,
  Notifications as NotificationsIcon,
  People as PeopleIcon,
  BarChart as BarChartIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import PersonIcon from "@mui/icons-material/Person";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";

import { Helmet } from "react-helmet-async";
import { apiRequest } from "../APIs/apiHelpers";
import { ENDPOINTS } from "../APIs/apiConstants";
import "../i18n";
// import { ENDPOINTS } from "../APIs/apiConstants";

function Dashboard({ islogin }) {
  const { t, i18n } = useTranslation();

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const [menu, setMenu] = useState("Dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reminders, setReminders] = useState([]);
  const [customer, setCustomer] = useState([]);
  const [loadingReminders, setLoadingReminders] = useState(true);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [totalSent, setTotalSent] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [remindersData, setRemindersData] = useState([]);
  const [order, setOrder] = useState("asc");

  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    islogin(false);
    navigate("/signin", { replace: true });
  };

  // ✅ Fetch reminders
  const fetchHistory = async () => {
  setLoadingReminders(true);
  try {
    const data = await apiRequest(ENDPOINTS.HISTORY, "GET");

    const historyData = data?.history || [];

    setReminders(historyData);

    // ✅ FIX: calculate total reminders instead of relying on backend
    setTotalSent(historyData.length);

  } catch {
    showAlert(t("Failed to fetch reminders"), "error");
  } finally {
    setLoadingReminders(false);
  }
};

  // ✅ Fetch customers
  const fetchCustomers = async () => {
  setLoadingCustomers(true);
  try {
    const data = await apiRequest(ENDPOINTS.CUSTOMERS, "GET");
    setCustomer(data);
    setTotalCustomers(data.length); // ✅ merged here
  } catch {
    showAlert(t("Failed to fetch customers"), "error");
  } finally {
    setLoadingCustomers(false);
  }
};

  // ✅ Fetch owner info
  const fetchOwner = async () => {
    try {
      const data = await apiRequest(ENDPOINTS.OWNER, "GET");
      setUser(data);
    } catch {
      showAlert(t("failedToFetchOwners"), "error");
    }
  };

  const fetchTotalCustomers = async () => {
    try {
      const data = await apiRequest(ENDPOINTS.CUSTOMERS, "GET");
      setTotalCustomers(data.length);
    } catch {
      showAlert(t("Failed to fetch reminders"), "error");
    }
  };

  const fetchReminders = async () => {
    try {
      const data = await apiRequest(ENDPOINTS.REMINDERS, "GET");
      setRemindersData(data.length);
    } catch {
      showAlert(t("Failed to fetch reminders"), "error");
    }
  };

  const handleRequestSort = () => {
  setOrder(order === "asc" ? "desc" : "asc");
};

  // ✅ useEffect to load all data
  useEffect(() => {
    fetchHistory();
    fetchCustomers();
    fetchOwner();
    fetchTotalCustomers();
    fetchReminders();
  }, []);

  const handleChangePage = (event, newPage) => setPage(newPage);
  const sortedReminders = [...reminders].sort((a, b) => {
  const serialA = reminders.indexOf(a) + 1;
  const serialB = reminders.indexOf(b) + 1;

  return order === "asc" ? serialA - serialB : serialB - serialA;
});

const currentData = Array.isArray(sortedReminders)
  ? sortedReminders.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    )
  : [];

  const menuItems = ["Dashboard", "Reminders", "Customers"];

  return (
    <>
      <Helmet>
        <title>Dashboard - Reminder App</title>
        <meta
          name="description"
          content="Overview of your reminders and customer activity."
        />
      </Helmet>
      <CssBaseline />
      <GlobalStyles
        styles={{ "*": { margin: 0, padding: 0, boxSizing: "border-box" } }}
      />

      {/* AppBar */}
      <AppBar position="fixed" sx={{ bgcolor: "#fff" }} color="default">
        <Toolbar sx={{ display: "flex", boxShadow: 5 }}>
          <Typography
            component={Link}
            to="/"
            style={{ textDecoration: "none", color: "inherit" }}
            variant="h4"
            sx={{ fontFamily: "Inter, sans-serif", fontWeight: "bold" }}
          >
            {t("reminderApp")}
          </Typography>

          {/* Desktop Menu */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              marginLeft: "auto",
              gap: 4,
            }}
          >
            {menuItems.map((item) => (
              <Link
                key={item}
                to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}
                style={{
                  textDecoration: "none",
                  color: menu === item ? "#9C664A" : "#333",
                  fontSize: "20px",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: menu === item ? "bold" : "normal",
                }}
                onClick={() => setMenu(item)}
              >
                {t(item)}
              </Link>
            ))}
            <Box>
              <IconButton onClick={handleClick}>
                <SettingsIcon sx={{ color: "#333" }} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <MenuItem onClick={handleClose}>
                  <PersonIcon sx={{ marginRight: 1 }} />
                  {t("profile")}
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <NotificationsActiveIcon sx={{ marginRight: 1 }} />
                  {t("notification")}
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <ExitToAppIcon sx={{ marginRight: 1 }} />
                  {t("logout")}
                </MenuItem>
                <MenuItem>
                  <LanguageIcon sx={{ marginRight: 1 }} />
                  {t("language")}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      ml: 3,
                      mt: 1,
                    }}
                  >
                    <Button
                      size="small"
                      onClick={() => i18n.changeLanguage("en")}
                      sx={{ textTransform: "none", mb: 0.5 }}
                    >
                      English
                    </Button>

                    <Button
                      size="small"
                      onClick={() => i18n.changeLanguage("hi")}
                      sx={{ textTransform: "none", mb: 0.5 }}
                    >
                      Hindi
                    </Button>

                    <Button
                      size="small"
                      onClick={() => i18n.changeLanguage("kn")}
                      sx={{ textTransform: "none" }}
                    >
                      Kannada
                    </Button>
                  </Box>
                </MenuItem>
              </Menu>
            </Box>

            <Link to="/signup">
              <img
                src={image1}
                alt="profile"
                height={40}
                style={{ borderRadius: "50%" }}
              />
            </Link>
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" }, marginLeft: "auto" }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <Box
            component={Link}
            to="/signup"
            onClick={() => setDrawerOpen(false)}
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              cursor: "pointer",
            }}
          >
            <img
              src={image1}
              alt="profile"
              height={50}
              style={{ borderRadius: "50%", marginRight: "10px" }}
            />
            <span style={{ fontWeight: "bold", textDecoration: "none" }}>
              {" "}
              SignUp / Login
            </span>
          </Box>
          <List>
            <ListItem
              button
              component={Link}
              to="/"
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemIcon>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/reminders"
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemIcon>
                <NotificationsIcon />
              </ListItemIcon>
              <ListItemText primary="Reminders" />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/customers"
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              <ListItemText primary="Customers" />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/reports"
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemIcon>
                <BarChartIcon />
              </ListItemIcon>
              <ListItemText primary="Reports" />
            </ListItem>
            <ListItem
              button
              component={Link}
              to="/settings"
              onClick={() => setDrawerOpen(false)}
            >
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Toolbar />

      {/* Dashboard Content */}
      <Container
        sx={{
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box
          display="flex"
          flexDirection={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          gap={2}
        >
          <Typography variant="h4">
            {t("Dashboard")}
            <Typography color="#9C664A" gutterBottom mb={3}>
              {" "}
              {t("overviewOfYourRemindersAndCustomerActivity")}
            </Typography>
          </Typography>
          <Typography
            variant="h7"
            sx={{
              color: "black",
              bgcolor: "#F5EBE8",
              fontWeight: "bold",
              borderRadius: 4,
              p: 1,
            }}
          >
            {t("welcome")},{" "}
            {user ? `${user.first_name} ${user.last_name}` : t("User")}!
          </Typography>
        </Box>

        {/* Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: 2,
            width: "100%",
            mb: 4,
          }}
        >
          {[
            { title: t("totalRemindersSent"), value: totalSent },
            { title: t("upcomingReminders"), value: remindersData },
            { title: t("recentCustomerActivity"), value: totalCustomers },
          ].map((card, idx) => (
            <Paper
              key={idx}
              sx={{
                p: 3,
                textAlign: "center",
                bgcolor: "#F5EBE8",
                boxShadow: 3,
                borderRadius: 3,
                transition: "all 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: 6,
                  bgcolor: "#f1e2dc",
                },
              }}
            >
              <Typography variant="h5" mt={2}>
                {card.title}
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", color: "#9C664A" }}
              >
                {card.value}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* Buttons */}
        <Stack
          direction={{ xs: "row", sm: "row" }}
          spacing={2}
          sx={{
            mb: 2,
            justifyContent: "flex-start",
            flexWrap: "wrap",
            gap: 2, // extra safeguard for spacing when wrapping
          }}
        >
          <Button
            variant="contained"
            sx={{
              borderColor: "#ffffff",
              background: "#F58C54",
              color: "black",
              fontWeight: "bold",
              borderRadius: "20px",
              textTransform: "none",
            }}
            onClick={() => navigate("/createreminder")}
          >
            {t("createNewReminder")}
          </Button>

          <Button
            variant="contained"
            sx={{
              borderColor: "#ffffff",
              bgcolor: "#f1e2dc",
              color: "black",
              fontWeight: "bold",
              borderRadius: "20px",
              textTransform: "none",
            }}
            onClick={() => navigate("/customers")}
          >
            {t("manageCustomers")}
          </Button>

          <Button
            variant="contained"
            sx={{
              bgcolor: "#F5EBE8",
              color: "black",
              fontWeight: "bold",
              borderRadius: "20px",
              textTransform: "none",
            }}
            onClick={() => navigate("/admin")}
          >
            Admin
          </Button>

        </Stack>

        {/* Table */}
        <Typography variant="h5" sx={{ mb: 1, mt: 4 }}>
          {t("recentReminders")}
        </Typography>
        <Paper sx={{ borderRadius: 2, boxShadow: 4, overflow: "hidden" }}>
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead sx={{ backgroundColor: "#F5EBE8", height: 50 }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold" }}>
  <TableSortLabel
    active
    direction={order}
    onClick={handleRequestSort}
  >
    {t("slNo")}
  </TableSortLabel>
</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {t("customerName")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {t("whatsAppNumber")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {t("remarks")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {t("sentDate")}
                  </TableCell>
                  {/* <TableCell sx={{ fontWeight: "bold" }}>
                    Next Reminder
                  </TableCell> */}
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {t("status")}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loadingReminders || loadingCustomers
                  ? // Show 5 skeleton rows while loading
                    Array.from({ length: 5 }).map((_, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Skeleton variant="text" />
                        </TableCell>
                        <TableCell>
                          <Skeleton variant="text" />
                        </TableCell>
                        <TableCell>
                          <Skeleton variant="text" />
                        </TableCell>
                        <TableCell>
                          <Skeleton variant="text" />
                        </TableCell>
                        <TableCell>
                          <Skeleton variant="text" />
                        </TableCell>
                        <TableCell>
                          <Skeleton
                            variant="rectangular"
                            width={200}
                            height={40}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  : // Show actual data
                    currentData.map((item, index) => (
                      <TableRow
                        key={item.id}
                        hover
                        sx={{
                          "&:hover": {
                            backgroundColor: "rgba(25, 118, 210, 0.08)",
                          },
                        }}
                      >
                        <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                        <TableCell>
                          {(() => {
                            const c = customer.find(
                              (cust) => cust.customer_id === item.customer_id,
                            );
                            return c ? `${c.first_name} ${c.last_name}` : null;
                          })()}
                        </TableCell>
                        <TableCell sx={{ color: "#9C664A" }}>
                          {item.whatsApp_number}
                        </TableCell>
                        <TableCell sx={{ color: "#9C664A" }}>
                          {item.message_description}
                        </TableCell>
                        <TableCell sx={{ color: "#9C664A" }}>
                          {item.sent_date}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={item.status}
                            sx={{
                              color: item.status === "sent" ? "green" : "red",
                              width: 100,
                              height: 40,
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
              </TableBody>
            </Table>
          </Box>
        </Paper>

        <TablePagination
          component="div"
          count={reminders.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[]}
          labelRowsPerPage=""
        />
      </Container>
    </>
  );
}

export default Dashboard;
