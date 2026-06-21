import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar - Fixed */}
      <div
        style={{
          width: "220px",
          background: "#F58C54",
          color: "#fff",
          height: "100vh",
          padding: "20px",
          position: "fixed",         // 🔥 Fixes scrolling
          top: 0,
          left: 0,
        }}
      >
        <h3>Admin Panel</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link to="/admin/dashboard" style={{ color: "#fff" }}>Dashboard</Link></li>
          <li><Link to="/admin/users" style={{ color: "#fff" }}>Users</Link></li>
          <li><Link to="/admin/user-activity" style={{ color: "#fff" }}>User Activity</Link></li>
          <li><Link to="/admin/audit" style={{ color: "#fff" }}>Audit Logs</Link></li>
          <li>
            <button
              onClick={handleLogout}
              style={{
                marginTop: "20px",
                padding: "6px 15px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Content area - Scrollable */}
      <div
        style={{
          flex: 1,
          padding: "20px",
          marginLeft: "220px",    // 🔥 Prevent content from going under sidebar
          height: "100vh",
          overflowY: "auto",      // 🔥 Only content scrolls
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;