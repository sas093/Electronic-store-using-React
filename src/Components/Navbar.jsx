import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg,#141e30,#243b55)",
        px: 2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
    
        <Typography variant="h6" fontWeight="bold">
          🔌 Electronics Store
        </Typography>

      
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/products">
            Products
          </Button>
          <Button color="inherit" component={Link} to="/offers">
            Offers
          </Button>
          <Button color="inherit" component={Link} to="/about">
            About
          </Button>
          <Button color="inherit" component={Link} to="/carts">
            Cart
          </Button>
          <Button
            component={Link}
            to="/admin"
            variant="outlined"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              "&:hover": {
                borderColor: "#ffdd59",
                color: "#ffdd59",
              },
            }}
          >
            Admin
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
