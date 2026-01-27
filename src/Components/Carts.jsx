import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
} from "@mui/material";

export default function Carts() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    mobile: "",
    product: "",
    address: "",
  });

  const change = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();

    const old = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...old, data]));

    alert("Registration Successful");
    setData({ name: "", mobile: "", product: "", address: "" });
    navigate("/");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #a1c4fd, #c2e9fb)", // <-- background changed
      }}
    >
      <Paper
        component="form"
        onSubmit={submit}
        sx={{
          width: 360,
          p: 3,
          borderRadius: 3,
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(10px)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h5" align="center" fontWeight="bold">
          Customer Registration
        </Typography>

        <TextField
          name="name"
          label="Customer Name"
          value={data.name}
          onChange={change}
          required
          fullWidth
          variant="filled"
          InputProps={{ sx: { borderRadius: 2 } }}
        />

        <TextField
          name="mobile"
          label="Mobile Number"
          value={data.mobile}
          onChange={change}
          required
          fullWidth
          variant="filled"
          InputProps={{ sx: { borderRadius: 2 } }}
        />

        <TextField
          name="product"
          label="Product Name"
          value={data.product}
          onChange={change}
          required
          fullWidth
          variant="filled"
          InputProps={{ sx: { borderRadius: 2 } }}
        />

        <TextField
          name="address"
          label="Address"
          value={data.address}
          onChange={change}
          required
          multiline
          rows={3}
          fullWidth
          variant="filled"
          InputProps={{ sx: { borderRadius: 2 } }}
        />

        <Button
          type="submit"
          sx={{
            mt: 1,
            py: 1.2,
            borderRadius: 2,
            background: "#ffdd59",
            color: "#000",
            fontWeight: "bold",
            "&:hover": { background: "#fbc531" },
          }}
        >
          Register
        </Button>
      </Paper>
    </Box>
  );
}
