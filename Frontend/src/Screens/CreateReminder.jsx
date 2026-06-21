import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  TextField,
  Checkbox,
  FormControlLabel,
  Box,
  CssBaseline,
  GlobalStyles,
  Stack,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Menu,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import PersonIcon from "@mui/icons-material/Person";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import {
  Dashboard as DashboardIcon,
  Notifications as NotificationsIcon,
  People as PeopleIcon,
  BarChart as BarChartIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { apiRequest } from "../APIs/apiHelpers";
import { ENDPOINTS } from "../APIs/apiConstants";
import image1 from "../assets/image.png";
import { useTranslation } from "react-i18next";
import LanguageIcon from "@mui/icons-material/Language";
import "../i18n";

const menuItems = ["Dashboard", "Reminders", "Customers"];

const CreateReminder = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [menu, setMenu] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    customer_id: "",
    birthday: "",
    purchase_date: "",
    due_date: "",
    note: "",
    confirmed: false,
  });

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("./signin");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      customer_id: parseInt(formData.customer_id),
      customer_birthday: formData.birthday
        ? dayjs(formData.birthday, "DD/MM/YYYY").format("YYYY-MM-DD")
        : null,
      purchase_date: formData.purchase_date
        ? dayjs(formData.purchase_date, "DD/MM/YYYY").format("YYYY-MM-DD")
        : null,
      due_date: formData.due_date
        ? dayjs(formData.due_date, "DD/MM/YYYY").format("YYYY-MM-DD")
        : null,
      description: formData.note || "",
      status: "Pending",
    };

    try {
      await apiRequest(ENDPOINTS.REMINDERS, "POST", payload, true);
      setSnack({
        open: true,
        message: t("reminderCreatedSuccessfully!"),
        severity: "success",
      });
    } catch (err) {
      setSnack({ open: true, message: t(err.message), severity: "error" });
    }
  };

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const data = await apiRequest(ENDPOINTS.CUSTOMERS, "GET", null, true);
        setCustomers(data);
      } catch (err) {
        showAlert(`${t("failedToFetchCustomers")}: ${err.message}`, "error");
      }
    };
    fetchCustomers();
  }, [t]);

  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{ "*": { margin: 0, padding: 0, boxSizing: "border-box" } }}
      />

      {/* AppBar */}
      <AppBar position="fixed" color="white" sx={{ bgcolor: "#fff" }}>
        <Toolbar sx={{ display: "flex", boxShadow: 5 }}>
          <Typography
            component={Link}
            to="/"
            style={{ textDecoration: "none", color: "inherit" }}
            variant="h4"
            sx={{ fontWeight: "bold" }}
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
                  color: menu === item ? "black" : "#333",
                  fontSize: "20px",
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

          {/* Mobile Menu */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" }, ml: "auto" }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <Box
            component={Link}
            to="/signup"
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              cursor: "pointer",
            }}
            onClick={() => setDrawerOpen(false)}
          >
            <img
              src={image1}
              alt="profile"
              height={50}
              style={{ borderRadius: "50%", mr: 1 }}
            />
            <span style={{ fontWeight: "bold" }}>{t("SignUp / Login")}</span>
          </Box>

          <List>
            {menuItems.map((item) => (
              <ListItem
                button
                component={Link}
                to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}
                key={item}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemIcon>
                  {item === "Dashboard" ? (
                    <DashboardIcon />
                  ) : item === "Reminders" ? (
                    <NotificationsIcon />
                  ) : item === "Customers" ? (
                    <PeopleIcon />
                  ) : (
                    <BarChartIcon />
                  )}
                </ListItemIcon>
                <ListItemText primary={t(item)} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Toolbar />

      {/* Form */}
      <Container sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          {t("createNewReminder")}
        </Typography>
        <Container maxWidth="sm">
          <form onSubmit={handleSubmit}>
            <Box mb={3}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: "bold", color: "#9C664A", mb: 1 }}
              >
                {t("customerName")}
              </Typography>
              <TextField
                select
                name="customer_id"
                value={formData.customer_id}
                onChange={handleChange}
                required
                variant="standard"
                fullWidth
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    bgcolor: "#F5F5F5",
                    borderRadius: 2,
                    height: 50,
                    px: 2,
                    border: "0.1px solid #ccc",
                    "&.Mui-focused": { borderColor: "#9C664A" },
                  },
                }}
              >
                <MenuItem value="">{t("selectCustomer")}</MenuItem>
                {customers.map((c) => (
                  <MenuItem key={c.customer_id} value={c.customer_id}>
                    {c.first_name} {c.last_name}
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            {/* Birthday, Purchase, Due Date pickers */}
            {["birthday", "purchase_date", "due_date"].map((field) => (
              <Box mb={3} key={field}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "bold", color: "#9C664A", mb: 1 }}
                >
                  {field === "birthday"
                    ? t("customerDateOfBirth")
                    : field === "purchase_date"
                      ? t("purchaseDate")
                      : t("dueDate")}
                </Typography>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    format="DD/MM/YYYY"
                    value={
                      formData[field]
                        ? dayjs(formData[field], "DD/MM/YYYY")
                        : null
                    }
                    maxDate={field !== "due_date" ? dayjs() : undefined}
                    onChange={(newValue) =>
                      setFormData({
                        ...formData,
                        [field]: newValue ? newValue.format("DD/MM/YYYY") : "",
                      })
                    }
                    slotProps={{
                      textField: {
                        required: true,
                        variant: "standard",
                        fullWidth: true,
                        InputProps: {
                          disableUnderline: true,
                          sx: {
                            bgcolor: "#F5F5F5",
                            borderRadius: 2,
                            height: 50,
                            px: 2,
                            border: "0.1px solid #ccc",
                            "&.Mui-focused": { borderColor: "#9C664A" },
                          },
                        },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Box>
            ))}

            {/* Description */}
            <Box mb={3}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: "bold", color: "#9C664A", mb: 1 }}
              >
                {t("description")}
              </Typography>
              <TextField
                placeholder={t("enterAnyAdditionalNotes")}
                name="note"
                value={formData.note}
                onChange={handleChange}
                multiline
                rows={3}
                variant="standard"
                fullWidth
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    bgcolor: "#F5F5F5",
                    borderRadius: 2,
                    px: 2,
                    border: "0.1px solid #ccc",
                    "&.Mui-focused": { borderColor: "#9C664A" },
                  },
                }}
              />
            </Box>

            {/* Checkbox + Button */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              mt={3}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    name="confirmed"
                    checked={formData.confirmed}
                    onChange={handleChange}
                    sx={{
                      color: "black",
                      "&.Mui-checked": { color: "#9C664A" },
                    }}
                  />
                }
                label={t("setRecurringReminder")}
              />
              <Button
                fullWidth={{ xs: true, sm: false }}
                variant="contained"
                sx={{
                  background: "#F58C54",
                  color: "black",
                  py: 1.5,
                  px: 4,
                  fontSize: "16px",
                  fontWeight: "bold",
                  borderRadius: 3,
                  textTransform: "none",
                  "&:hover": { background: "#F58C54" },
                }}
                type="submit"
              >
                {t("createReminder")}
              </Button>
            </Stack>
          </form>
        </Container>
      </Container>

      <Snackbar
        open={snack.open}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        autoHideDuration={4000}
        onClose={() => setSnack({ ...snack, open: false })}
      >
        <Alert severity={snack.severity} sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default CreateReminder;
