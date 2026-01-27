import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export default function Admin({ setIsAdmin }) {
  const ADMIN_PASSWORD = "admin123";

  const [pass, setPass] = useState("");
  const [login, setLogin] = useState(false);

  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const [editIndex, setEditIndex] = useState(null);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [product, setProduct] = useState("");
  const [address, setAddress] = useState("");

  const check = () => {
    if (!pass) return alert("Enter Admin Password");
    if (pass === ADMIN_PASSWORD) {
      setLogin(true);
      setIsAdmin(true);
    } else alert("Wrong Admin Password");
  };

  const logout = () => {
    setLogin(false);
    setPass("");
    setIsAdmin(false);
  };

  const editOrder = (i) => {
    const o = orders[i];
    setName(o.name);
    setMobile(o.mobile);
    setProduct(o.product);
    setAddress(o.address);
    setEditIndex(i);
  };

  const del = (i) => {
    const updated = orders.filter((_, index) => index !== i);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  if (!login) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg,#1e3c72,#2a5298)",
        }}
      >
        <Paper sx={{ p: 4, width: 320, borderRadius: 3 }}>
          <Typography variant="h5" align="center" mb={2}>
            Admin Login
          </Typography>

          <TextField
            type="password"
            label="Admin Password"
            fullWidth
            onChange={(e) => setPass(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Button variant="contained" fullWidth onClick={check}>
            Login
          </Button>
        </Paper>
      </Box>
    );
  }


  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f4f6f8" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <Typography variant="h4">Admin Dashboard</Typography>
        <Button variant="contained" color="error" onClick={logout}>
          Logout
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ background: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "#fff" }}>Name</TableCell>
              <TableCell sx={{ color: "#fff" }}>Mobile</TableCell>
              <TableCell sx={{ color: "#fff" }}>Product</TableCell>
              <TableCell sx={{ color: "#fff" }}>Address</TableCell>
              <TableCell sx={{ color: "#fff" }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Orders Found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((o, i) => (
                <TableRow key={i}>
                  <TableCell>{o.name}</TableCell>
                  <TableCell>{o.mobile}</TableCell>
                  <TableCell>{o.product}</TableCell>
                  <TableCell>{o.address}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ mr: 1 }}
                      onClick={() => editOrder(i)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="error"
                      onClick={() => del(i)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
