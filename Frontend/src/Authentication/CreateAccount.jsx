import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Snackbar,
  Alert,
  Card,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import { Visibility, VisibilityOff } from "@mui/icons-material";

import { apiRequest } from "../APIs/apiHelpers";
import { ENDPOINTS } from "../APIs/apiConstants";

const CreateAccount = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    business_type: "",
    business_name: "",
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    whatsApp_number: "",
    city: "",
    birthday: "",
    address: "",
    state: "",
    password: "",
    status: false,
  });

  const [errors, setErrors] = useState({
    email: "",
    phone_number: "",
    whatsApp_number: "",
    password: "",
  });

  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("info");

  const showAlert = (message, severity = "error") => {
    setAlertMessage(message);
    setAlertSeverity(severity);
    setAlertOpen(true);
  };

  const handleAlertClose = () => setAlertOpen(false);

  // Regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[{\]};:'",<.>/?\\|`~]).{8,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    // Validation
    if (name === "email") {
      setErrors((prev) => ({
        ...prev,
        email: emailRegex.test(value) ? "" : "Invalid email format!",
      }));
    }

    if (name === "phone_number") {
      setErrors((prev) => ({
        ...prev,
        phone_number: phoneRegex.test(value)
          ? ""
          : "Enter valid 10-digit number!",
      }));
    }

    if (name === "whatsApp_number") {
      setErrors((prev) => ({
        ...prev,
        whatsApp_number: phoneRegex.test(value)
          ? ""
          : "Enter valid 10-digit number!",
      }));
    }

    if (name === "password") {
      setErrors((prev) => ({
        ...prev,
        password: passwordRegex.test(value)
          ? ""
          : "Password must be at least 8 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 special character.",
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched for validation
    setTouched({
      business_type: true,
      business_name: true,
      first_name: true,
      last_name: true,
      city: true,
      email: true,
      phone_number: true,
      whatsApp_number: true,
      birthday: true,
      address: true,
      state: true,
      password: true,
      status: true,
    });

    // Client-side validation
    if (!formData.business_type) return showAlert("Business Type is required!");
    if (!formData.business_name) return showAlert("Business Name is required!");
    if (!formData.first_name) return showAlert("First Name is required!");
    if (!formData.last_name) return showAlert("Last Name is required!");
    if (!formData.email || errors.email)
      return showAlert("Enter a valid email!");
    if (!formData.phone_number || errors.phone_number)
      return showAlert("Enter a valid phone number!");
    if (!formData.whatsApp_number || errors.whatsApp_number)
      return showAlert("Enter a valid WhatsApp number!");
    if (!formData.city) return showAlert("City is required!");
    if (!formData.birthday) return showAlert("Birthday is required!");
    if (!formData.address) return showAlert("Address is required!");
    if (!formData.state) return showAlert("State is required!");
    if (!formData.password || errors.password)
      return showAlert("Enter a valid password!");
    if (!formData.status) return showAlert("You must accept the terms!");

    try {
      // Convert boolean to string for backend
      const payload = {
        ...formData,
        status: formData.status ? "true" : "false",
      };

      // ✅ Use apiRequest
      const data = await apiRequest(ENDPOINTS.REGISTER, "POST", payload, false);

      showAlert("Account created successfully!", "success");
      console.log("Registered:", data);

      setTimeout(() => navigate("/signin"), 1500);
    } catch (err) {
      console.error("Error:", err);
      showAlert(err.message || "Something went wrong!", "error");
    }
  };

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          px: 2,
          py: 4,
        }}
      >
        <Card
          elevation={7}
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", sm: 900 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            minHeight: { xs: "auto", sm: 600 },
            alignItems: "stretch",
          }}
        >
          {/* Left Panel */}
          <Box
            sx={{
              flexBasis: { xs: "100%", sm: "35%" },
              backgroundColor: "#F58C54",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h3"
              sx={{
                color: "white",
                fontWeight: "bold",
                textAlign: "center",
                px: 2,
              }}
            >
              Welcome to Our Platform
            </Typography>
          </Box>

          {/* Form */}
          <Box
            sx={{
              flexBasis: { xs: "100%", sm: "65%" },
              p: { xs: 2, sm: 4 },
              overflow: "auto",
            }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{ fontWeight: "bold", color: "#9C664A", mb: 3 }}
            >
              Create Account
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              {/* Business Type */}
             <TextField
  label="Business Type"
  select
  name="business_type"
  value={formData.business_type}
  onChange={handleChange}
  onBlur={handleBlur}
  fullWidth
  error={touched.business_type && !formData.business_type}
  SelectProps={{
    inputProps: {
      "data-cy": "business-type-select", // Cypress can target this directly
    },
  }}
>
  <MenuItem value="">Select business type</MenuItem>
  <MenuItem value="Retail">Retail</MenuItem>
  <MenuItem value="Wholesale">Wholesale</MenuItem>
</TextField>


              {/* Business Name */}
              <TextField
                margin="dense"
                label="Shop Name"
                placeholder="Enter your shop name"
                name="business_name"
                value={formData.business_name}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.business_name && !formData.business_name}
              />

              {/* First Name */}
              <TextField
                margin="dense"
                label="First Name"
                placeholder="Enter first name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.first_name && !formData.first_name}
              />

              {/* Last Name */}
              <TextField
                margin="dense"
                label="Last Name"
                placeholder="Enter last name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.last_name && !formData.last_name}
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
               <DatePicker
  label="Date of Birth"
  value={formData.birthday ? dayjs(formData.birthday, "YYYY-MM-DD") : null}
  maxDate={dayjs()}
  onChange={(newValue) =>
    setFormData({
      ...formData,
      birthday: newValue ? newValue.format("YYYY-MM-DD") : "",
    })
  }
  inputFormat="DD/MM/YYYY"
  renderInput={(params) => (
    <TextField
      {...params}
      data-cy="dob-input" // <-- attach here
      required
      fullWidth
      margin="dense"
      variant="outlined"
      error={touched.birthday && !formData.birthday}
      helperText={touched.birthday && !formData.birthday ? "Required" : ""}
    />
  )}
/>

              </LocalizationProvider>

              {/* Email */}
              <TextField
                margin="dense"
                label="Email"
                placeholder="Enter your email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.email && (!!errors.email || !formData.email)}
                helperText={
                  touched.email
                    ? errors.email || (!formData.email ? "Required" : "")
                    : ""
                }
              />

              {/* Phone */}
              <TextField
                margin="dense"
                label="Mobile"
                placeholder="Enter your mobile number"
                name="phone_number"
                type="tel"
                value={formData.phone_number}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={
                  touched.phone_number &&
                  (!!errors.phone_number || !formData.phone_number)
                }
                helperText={
                  touched.phone_number
                    ? errors.phone_number ||
                      (!formData.phone_number ? "Required" : "")
                    : ""
                }
              />

              {/* WhatsApp */}
              <TextField
                margin="dense"
                label="WhatsApp"
                placeholder="Enter WhatsApp number"
                name="whatsApp_number"
                type="tel"
                value={formData.whatsApp_number}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={
                  touched.whatsApp_number &&
                  (!!errors.whatsApp_number || !formData.whatsApp_number)
                }
                helperText={
                  touched.whatsApp_number
                    ? errors.whatsApp_number ||
                      (!formData.whatsApp_number ? "Required" : "")
                    : ""
                }
              />

              {/* City */}
              <TextField
                margin="dense"
                label="City"
                placeholder="Enter your city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.city && !formData.city}
              />

              {/* Birthday */}

              {/* Address */}
              <TextField
                margin="dense"
                label="Address"
                placeholder="Enter your address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.address && !formData.address}
              />

              {/* State */}
              <TextField
                margin="dense"
                label="State"
                placeholder="Enter your state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.state && !formData.state}
              />

              {/* Password */}
              <TextField
                margin="dense"
                label="Password"
                placeholder="Enter your password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={
                  touched.password && (!!errors.password || !formData.password)
                }
                helperText={
                  touched.password
                    ? errors.password || (!formData.password ? "Required" : "")
                    : ""
                }
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleTogglePassword} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Terms */}
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.status}
                    onChange={handleChange}
                    name="status"
                    sx={{ color: "#9C664A" }}
                  />
                }
                label={
                  <Typography
                    variant="body2"
                    color={
                      !formData.status && touched.status ? "error" : "inherit"
                    }
                  >
                    I agree to the{" "}
                    <Link to="/terms" style={{ color: "#9C664A" }}>
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" style={{ color: "#9C664A" }}>
                      Privacy Policy
                    </Link>
                  </Typography>
                }
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  background: "#F58C54",
                  color: "black",
                  py: 1.5,
                  fontSize: "16px",
                  borderRadius: 3,
                  textTransform: "none",
                  "&:hover": { background: "#F58C54" },
                  mt: 2,
                }}
              >
                Create Account
              </Button>

              <Typography variant="body2" mt={2} align="center">
                Already have an account?{" "}
                <Link to="/signin" style={{ color: "#9C664A" }}>
                  Login
                </Link>
              </Typography>
            </Box>
          </Box>
        </Card>
      </Box>

      {/* Snackbar */}
      <Snackbar
        open={alertOpen}
        autoHideDuration={5000}
        onClose={handleAlertClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleAlertClose}
          severity={alertSeverity}
          sx={{ width: "100%" }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CreateAccount;
