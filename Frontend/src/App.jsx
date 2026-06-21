import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "../theme";
import { HelmetProvider } from "react-helmet-async";
import React, { Suspense, lazy, useState } from "react";
import Protectedroute from "./Protectedroute";

// ✅ Lazy-loaded imports (existing)
const Dashboard = lazy(() => import("./Screens/Dashboard"));
const CreateReminder = lazy(() => import("./Screens/CreateReminder"));
const Customers = lazy(() => import("./Screens/Customers"));
const Reminders = lazy(() => import("./Screens/Reminders"));
const CreateAccount = lazy(() => import("./Authentication/CreateAccount"));
const Login = lazy(() => import("./Authentication/Login"));
const SettingsPage = lazy(() => import("./Settings/Notification"));
const Razorpay = lazy(() => import("./Payment/Razorpay"));

// ✅ Admin Lazy Imports (NEW)
const AdminLayout = lazy(() => import("./Screens/Admin/AdminLayout"));
const Users = lazy(() => import("./Screens/Admin/users"));
const UserActivity = lazy(() => import("./Screens/Admin/useractivity"));
const AuditLogPage = lazy(() => import("./Screens/Admin/AuditLog"));

function App() {
  const [Auth, isAuth] = useState(false);

  // ✅ Get role reactively so it re-evaluates on re-render after login
  const [role, setRole] = useState(localStorage.getItem("role"));

  // Keep role in sync when isAuth is called
  const handleAuth = (val) => {
    isAuth(val);
    setRole(localStorage.getItem("role"));
  };

  return (
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>

            {/* ================= AUTH ROUTES ================= */}
            <Route
              path="/signup"
              element={<CreateAccount islogin={handleAuth} />}
            />

            <Route
              path="/signin"
              element={<Login islogin={handleAuth} />}
            />

            {/* ================= USER ROUTES ================= */}
            <Route
              path="/"
              element={
                <Protectedroute check={Auth}>
                  <Dashboard islogin={handleAuth} />
                </Protectedroute>
              }
            />

            <Route
              path="/createreminder"
              element={
                <Protectedroute check={Auth}>
                  <CreateReminder />
                </Protectedroute>
              }
            />

            <Route
              path="/customers"
              element={
                <Protectedroute check={Auth}>
                  <Customers />
                </Protectedroute>
              }
            />

            <Route path="/payments" element={<Razorpay />} />

            <Route
              path="/reminders"
              element={
                <Protectedroute check={Auth}>
                  <Reminders />
                </Protectedroute>
              }
            />

            <Route
              path="/settings"
              element={
                <Protectedroute check={Auth}>
                  <SettingsPage islogout={handleAuth} />
                </Protectedroute>
              }
            />

            {/* ================= ADMIN ROUTES (NEW) ================= */}
            <Route
              path="/admin"
              element={
                role === "admin" ? (
                  <AdminLayout />
                ) : (
                  <Navigate to="/signin" />
                )
              }
            >
              <Route index element={<Navigate to="users" replace />} />
              <Route path="users" element={<Users />} />
              <Route path="user-activity" element={<UserActivity />} />
              <Route path="audit" element={<AuditLogPage />} />
            </Route>

            {/* ================= DEFAULT FALLBACK ================= */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>
        </Suspense>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;