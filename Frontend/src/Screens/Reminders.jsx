import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Table,
  TableHead,
  TableRow,
  TextField,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  TablePagination,
  Chip,
  CssBaseline,
  GlobalStyles,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
  Button,
  Skeleton
} from "@mui/material";

import TableSortLabel from "@mui/material/TableSortLabel";

import {
  Settings as SettingsIcon
} from "@mui/icons-material";

import PersonIcon from "@mui/icons-material/Person";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import LanguageIcon from "@mui/icons-material/Language";

import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

import image1 from "../assets/image.png";
import { ENDPOINTS } from "../APIs/apiConstants";
import { apiRequest } from "../APIs/apiHelpers";
import "../i18n";

const Reminders = () => {

  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [menu, setMenu] = useState("Reminders");
  const [remindersData, setRemindersData] = useState([]);
  const [customer, setCustomer] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const itemsPerPage = 10;

  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("due_date");

  const placeholders = ["Search by Customer", "Search by Date"];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const menuItems = ["Dashboard", "Reminders", "Customers"];

  ////////////////////////////////////////////
  // ✅ STRONG DATE PARSER
  ////////////////////////////////////////////
  const parseDate = (dateStr) => {
    if (!dateStr) return 0;

    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d.getTime();

    const parts = dateStr.split(/[-/]/);
    if (parts.length === 3) {
      const [day, month, year] = parts;
      const formatted = `${year}-${month}-${day}`;
      const parsed = new Date(formatted);
      if (!isNaN(parsed.getTime())) return parsed.getTime();
    }

    return 0;
  };

  ////////////////////////////////////////////
  // FETCH DATA
  ////////////////////////////////////////////
  const fetchReminders = async () => {
    setLoading(true);
    try {
      const data = await apiRequest(ENDPOINTS.REMINDERS, "GET");
      setRemindersData(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const data = await apiRequest(ENDPOINTS.CUSTOMERS, "GET", null, true);
      setCustomer(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchReminders();
    fetchCustomers();
  }, []);

  ////////////////////////////////////////////
  // PLACEHOLDER ROTATION
  ////////////////////////////////////////////
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  ////////////////////////////////////////////
  // LOGOUT
  ////////////////////////////////////////////
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/signin");
  };

  ////////////////////////////////////////////
  // SORT HANDLER
  ////////////////////////////////////////////
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
    setCurrentPage(0);
  };

  ////////////////////////////////////////////
  // SEARCH FILTER
  ////////////////////////////////////////////
  const filteredReminders = useMemo(() => {
    return remindersData.filter((item) => {

      const cust = customer.find(
        (c) => c.customer_id === item.customer_id
      );

      const customerName = cust
        ? `${cust.first_name} ${cust.last_name}`.toLowerCase()
        : "";

      return (
        customerName.includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.due_date?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [remindersData, customer, searchTerm]);

  ////////////////////////////////////////////
  // SORT (FINAL FIX)
  ////////////////////////////////////////////
  const sortedReminders = useMemo(() => {
    return [...filteredReminders].sort((a, b) => {

      const dateA = parseDate(a.due_date);
      const dateB = parseDate(b.due_date);

      return order === "asc"
        ? dateA - dateB
        : dateB - dateA;
    });
  }, [filteredReminders, order]);

  ////////////////////////////////////////////
  // PAGINATION
  ////////////////////////////////////////////
  const currentData = sortedReminders.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  const handleChangePage = (event, newPage) => {
    setCurrentPage(newPage);
  };

  ////////////////////////////////////////////
  // UI
  ////////////////////////////////////////////
  return (
    <>
      <CssBaseline />
      <GlobalStyles styles={{ "*": { margin: 0, padding: 0, boxSizing: "border-box" } }} />

      <Helmet>
        <title>Reminders</title>
      </Helmet>

      <AppBar position="fixed" sx={{ bgcolor: "#fff" }}>
        <Toolbar sx={{ display: "flex", boxShadow: 5 }}>

          <Typography
            component={Link}
            to="/"
            variant="h4"
            sx={{ textDecoration: "none", color: "inherit", fontWeight: "bold" }}
          >
            {t("reminderApp")}
          </Typography>

          <Box sx={{ display: { xs: "none", md: "flex" }, marginLeft: "auto", gap: 4 }}>

            {menuItems.map((item) => (
              <Link
                key={item}
                to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}
                style={{
                  textDecoration: "none",
                  color: menu === item ? "#9C664A" : "#333",
                  fontSize: "20px"
                }}
                onClick={() => setMenu(item)}
              >
                {t(item)}
              </Link>
            ))}

            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <SettingsIcon />
            </IconButton>

            <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>

              <MenuItem>
                <PersonIcon sx={{ mr: 1 }} />
                {t("profile")}
              </MenuItem>

              <MenuItem onClick={handleLogout}>
                <ExitToAppIcon sx={{ mr: 1 }} />
                {t("logout")}
              </MenuItem>

              <MenuItem>
                <LanguageIcon sx={{ mr: 1 }} />
                {t("language")}
                <Box sx={{ ml: 2 }}>
                  <Button onClick={() => i18n.changeLanguage("en")}>EN</Button>
                  <Button onClick={() => i18n.changeLanguage("hi")}>HI</Button>
                  <Button onClick={() => i18n.changeLanguage("kn")}>KN</Button>
                </Box>
              </MenuItem>

            </Menu>

            <Link to="/signup">
              <img src={image1} alt="profile" height="40" style={{ borderRadius: "50%" }} />
            </Link>

          </Box>
        </Toolbar>
      </AppBar>

      <Toolbar />

      <Container>

        <Typography variant="h4" mt={3}>
          {t("reminderLog")}
        </Typography>

        <Typography color="#9C664A">
          {t("trackAndAnalyzeAllSentReminders")}
        </Typography>

        <Box display="flex" justifyContent="space-between" mt={3} mb={2}>

          <TextField
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(0);
            }}
            placeholder={placeholders[placeholderIndex]}
            sx={{
              width: "400px",
              bgcolor: "#F5EBE8",
              borderRadius: "50px",
              "& fieldset": { border: "none" }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaSearch />
                </InputAdornment>
              )
            }}
          />

          <Button
            variant="contained"
            sx={{ background: "#F58C54", color: "black", borderRadius: "20px" }}
            onClick={() => navigate("/createreminder")}
          >
            + {t("createNewReminder")}
          </Button>

        </Box>

        <TableContainer component={Paper}>
          <Table>

            <TableHead sx={{ backgroundColor: "#F5EBE8" }}>
              <TableRow>
                <TableCell>{t("Reminder No")}</TableCell>
                <TableCell>{t("customerName")}</TableCell>
                <TableCell>{t("reminderContent")}</TableCell>
                <TableCell>{t("purchaseDate")}</TableCell>

                <TableCell>
                  <TableSortLabel
                    active={true}
                    direction={order}
                    onClick={() => handleRequestSort("due_date")}
                  >
                    {t("dueDate")}
                  </TableSortLabel>
                </TableCell>

                <TableCell>{t("status")}</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {loading ? (
                [...Array(5)].map((_, i) => (
                  <TableRow key={i}>
                    {[1,2,3,4,5,6].map((_, j) => (
                      <TableCell key={j}><Skeleton /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                currentData.map((item, index) => {

                  const cust = customer.find(
                    c => c.customer_id === item.customer_id
                  );

                  return (
                    <TableRow key={item.id} hover>

                      <TableCell>
                        {currentPage * itemsPerPage + index + 1}
                      </TableCell>

                      <TableCell>
                        {cust ? `${cust.first_name} ${cust.last_name}` : ""}
                      </TableCell>

                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.purchase_date}</TableCell>
                      <TableCell>{item.due_date}</TableCell>

                      <TableCell>
                        <Chip label={item.status} sx={{ width: 100 }} />
                      </TableCell>

                    </TableRow>
                  );
                })
              )}

            </TableBody>

          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          page={currentPage}
          onPageChange={handleChangePage}
          rowsPerPage={itemsPerPage}
          rowsPerPageOptions={[]}
          count={sortedReminders.length}
        />

      </Container>
    </>
  );
};

export default Reminders;