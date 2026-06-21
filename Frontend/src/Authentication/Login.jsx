import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Card,
  InputAdornment,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { apiRequest } from "../APIs/apiHelpers";
import { ENDPOINTS } from "../APIs/apiConstants";

const Login = ({ islogin }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({ identifier: "", password: "" });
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

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={[}\]:;"'<>,.?/~`|\\]).{8,}$/;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });

    if (name === "identifier") {
      setErrors((prev) => ({
        ...prev,
        identifier:
          emailRegex.test(value) || value.trim().length > 0
            ? ""
            : t("invalidEmailFormat!"),
      }));
    }

    if (name === "password") {
      setErrors((prev) => ({
        ...prev,
        password: passwordRegex.test(value) ? "" : t("passwordRequirements"),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ identifier: true, password: true });

    if (!formData.identifier || !formData.password) {
      showAlert(t("required"), "error");
      return;
    }

    if (errors.identifier || errors.password) {
      showAlert(t("Please fix validation errors before submitting."), "error");
      return;
    }

    try {
      const data = await apiRequest(ENDPOINTS.LOGIN, "POST", formData, false);

      // ✅ IMPORTANT FIX START
      localStorage.setItem("access_token", data.access_token);

      // 🔥 Store role (THIS WAS MISSING)
      localStorage.setItem("role", data.role);
      // ✅ IMPORTANT FIX END

      showAlert(t("Login successful!"), "success");

      islogin(true);

      // ✅ Optional smart redirect
      if (data.role === "admin") {
        navigate("/admin/users", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

    } catch (err) {
      showAlert(err.message || t("Something went wrong!"), "error");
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
            minHeight: { xs: "auto", sm: 400 },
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
              {t(" Welcome to Our Platform")}
            </Typography>
          </Box>

          {/* Right Panel */}
          <Box sx={{ flexBasis: { xs: "100%", sm: "65%" }, p: { xs: 2, sm: 4 } }}>
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{ fontWeight: "bold", color: "#9C664A" }}
            >
              {t("login")}
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <TextField
                margin="dense"
                label={t("email")}
                name="identifier"
                value={formData.identifier}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.identifier && !!errors.identifier}
                helperText={touched.identifier && errors.identifier}
              />

              <TextField
                margin="dense"
                label={t("password")}
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                fullWidth
                error={touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleTogglePassword}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  background: "#F58C54",
                  color: "black",
                  mt: 2,
                }}
              >
                {t("login")}
              </Button>

              <Typography variant="body2" mt={2} align="center">
                {t("Don’t have an account?")}{" "}
                <Link to="/signup">{t("Create Account")}</Link>
              </Typography>
            </Box>
          </Box>
        </Card>
      </Box>

      <Snackbar open={alertOpen} autoHideDuration={5000} onClose={handleAlertClose}>
        <Alert onClose={handleAlertClose} severity={alertSeverity}>
          {alertMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Login;