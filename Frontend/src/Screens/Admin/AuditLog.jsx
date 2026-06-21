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
  TablePagination,
  Chip,
  Skeleton,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { apiRequest } from "../../APIs/apiHelpers";
import { ENDPOINTS } from "../../APIs/apiConstants";

const tableColor = "#F58C54";

const AuditLog = () => {
  const [records, setRecords] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await apiRequest(ENDPOINTS.AUDIT, "GET", null, true);
        setRecords(data);
        setFiltered(data);
      } catch (e) {
        console.error(e);
        setError(e.message || "Failed to load audit logs");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      records.filter(
        (r) =>
          r.action?.toLowerCase().includes(q) ||
          r.table_name?.toLowerCase().includes(q) ||
          r.ip_address?.toLowerCase().includes(q)
      )
    );
    setPage(0);
  }, [search, records]);

  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={1}>
        Audit Logs
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        All recorded actions across the system
      </Typography>

      <TextField
        size="small"
        placeholder="Search by action, table or IP..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2, width: 320 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}

      <Paper sx={{ borderRadius: 2, boxShadow: 3, overflow: "hidden" }}>
        <Box sx={{ overflowX: "auto" }}>
          <Table size="small">
            <TableHead sx={{ backgroundColor: tableColor }}>
              <TableRow>
                {["#", "Owner ID", "Action", "Table", "IP Address", "Date & Time"].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: "bold", color: "#fff" }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from({ length: 6 }).map((__, j) => (
                        <TableCell key={j}>
                          <Skeleton variant="text" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : paginated.map((row, idx) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{page * rowsPerPage + idx + 1}</TableCell>
                      <TableCell>{row.owner_id ?? "—"}</TableCell>
                      <TableCell>{row.action ?? "—"}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.table_name ?? "—"}
                          size="small"
                          sx={{ bgcolor: "#F5EBE8", fontWeight: "bold" }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: "#9C664A" }}>
                        {row.ip_address ?? "—"}
                      </TableCell>
                      <TableCell>{row.created_at ?? "—"}</TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[]}
        labelRowsPerPage=""
      />
    </Box>
  );
};

export default AuditLog;
