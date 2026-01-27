import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

export default function Home() {
  const categories = [
    {
      name: "Mobiles",
      img: "https://th.bing.com/th/id/OIP.ettt6vf1TptDWvRHDMJIsQAAAA?w=186&h=187&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      name: "TVs",
      img: "https://tse1.mm.bing.net/th/id/OIP.NNyj3Z2sibp05NcqDFTI7gHaD_?pid=ImgDet&w=189&h=101&c=7&o=7&rm=3",
    },
    {
      name: "Smart Gadgets",
      img: "https://img.freepik.com/premium-photo/collection-electronic-gadgets-accessories-including-headphones-cameras-game-controllers-laptop-other-tech-devices_1187703-129882.jpg?w=2000",
    },
    {
      name: "Home Appliances",
      img: "https://th.bing.com/th/id/OIP.E5jX6Gk3ZmFRXM1VOgGu6gHaF7?w=192&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://static.vecteezy.com/system/resources/previews/050/532/704/non_2x/a-store-with-many-electronic-devices-on-display-photo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "#fff",
      }}
    >
      <AppBar
        position="sticky"
        sx={{
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(6px)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight="bold">
            ElectroMart
          </Typography>

          <Box sx={{ display: "flex", gap: 3, fontWeight: "bold" }}>
            <Typography sx={{ cursor: "pointer" }}>Mobiles</Typography>
            <Typography sx={{ cursor: "pointer" }}>Laptops</Typography>
            <Typography sx={{ cursor: "pointer" }}>Accessories</Typography>
            <Typography sx={{ cursor: "pointer" }}>Offers</Typography>
          </Box>

          <TextField
            size="small"
            placeholder="Search categories"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              background: "#fff",
              borderRadius: "20px",
              "& fieldset": { border: "none" },
            }}
          />
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          height: "40vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          px: 2,
        }}
      >
        <Typography variant="h2" fontWeight="bold">
          WELCOME TO ALL
        </Typography>
        
      </Box>

     
      <Typography variant="h4" align="center" mb={4}>
        Shop by Category
      </Typography>

      <Grid container spacing={4} justifyContent="center" mb={8}>
        {filteredCategories.length > 0 ? (
          filteredCategories.map((item, index) => (
            <Grid item key={index}>
              <Card
                sx={{
                  width: 220,
                  p: 2,
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(12px)",
                  borderRadius: 3,
                  textAlign: "center",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                  transition: "0.3s",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-10px)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="120"
                  image={item.img}
                  alt={item.name}
                  sx={{ borderRadius: 2, mb: 1 }}
                />
                <CardContent sx={{ p: 0 }}>
                  <Typography
                    fontWeight="bold"
                    sx={{
                      color: "#FFD700", 
                      textShadow: "1px 1px 2px rgba(0,0,0,0.5)", 
                    }}
                  >
                    {item.name}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography>No categories found.</Typography>
        )}
      </Grid>

    
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: 2,
          p: 3,
          background: "rgba(0,0,0,0.5)",
          fontWeight: "bold",
        }}
      >
        <Typography> Free Delivery</Typography>
        <Typography> Secure Payment</Typography>
        <Typography> Easy Returns</Typography>
      </Box>
    </Box>
  );
}
