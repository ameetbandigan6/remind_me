import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Chip,
  Skeleton,
} from "@mui/material";
import { apiRequest } from "../../APIs/apiHelpers";

function UserActivityPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await apiRequest("/user-activity", "GET", null, true);
        setUsers(data);
      } catch (err) {
        setError(err?.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={1}>
        User Activity Management
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        All registered users (non-admin)
      </Typography>

      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table size="small">
          <TableHead sx={{ backgroundColor: "#F58C54" }}>
            <TableRow>
              {["#", "Business Type", "Shop Name", "Name", "Email", "Phone", "City", "State", "Status"].map((h) => (
                <TableCell key={h} sx={{ fontWeight: "bold", color: "#fff" }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 9 }).map((__, j) => (
                      <TableCell key={j}><Skeleton variant="text" /></TableCell>
                    ))}
                  </TableRow>
                ))
              : users.length === 0
              ? (
                <TableRow>
                  <TableCell colSpan={9} align="center">No Users Found</TableCell>
                </TableRow>
              )
              : users.map((user, idx) => (
                <TableRow key={user.owner_id} hover>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>{user.business_type || "—"}</TableCell>
                  <TableCell>{user.business_name || "—"}</TableCell>
                  <TableCell>{`${user.first_name || ""} ${user.last_name || ""}`.trim() || "—"}</TableCell>
                  <TableCell>{user.email || "—"}</TableCell>
                  <TableCell>{user.phone_number || "—"}</TableCell>
                  <TableCell>{user.city || "—"}</TableCell>
                  <TableCell>{user.state || "—"}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.status || "—"}
                      size="small"
                      color={user.status === "true" ? "success" : "default"}
                      sx={{ fontWeight: "bold" }}
                    />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default UserActivityPage;
