import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
} from "@mui/material";

export default function Offers() {
  const offers = [
    {
      name: "First Time Customer",
      img: "https://th.bing.com/th/id/OIP.U2dVYZybmgG--NgcLcbZbwHaEq?w=275&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "First visit customers get 10% OFF on all electronic items.",
    },
    {
      name: "Festival Discounts",
      img: "https://th.bing.com/th/id/OIP.QJFbMYl1nVnfw8abjrC6AgHaDu?w=329&h=176&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "Diwali, Pongal, New Year time-la special price & cashback offers.",
    },
    {
      name: "Combo Offers",
      img: "https://th.bing.com/th/id/OIP.5cRQ51CKFToU7YyhONRABAHaKc?w=121&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "Mobile + Accessories / TV + Home Theatre combo offers available.",
    },
    {
      name: "Exchange Offers",
      img: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b",
      desc: "Extra discount if you exchange old mobile, laptop, or fridge",
    },
    {
      name: "No Cost EMI",
      img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      desc: "Easy EMI options available on Credit/Debit cards.",
    },
    {
      name: "Seasonal Sales",
      img: "https://th.bing.com/th/id/OIP.97im1Q_w98tmtJ5Vr2-4nwHaFu?w=222&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "Summer AC Sale, Monsoon Appliance Sale & Year End Sale.",
    },
    {
      name: "Limited Time Deals",
      img: "https://th.bing.com/th/id/OIP.n-h2ub6ooevesxcAhoiWEAHaDt?w=340&h=174&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "Hurry! Special discounts on selected products today only.",
    },
    {
      name: "New Arrivals",
      img: "https://th.bing.com/th/id/OIP.fG3xCNdZPFX5NeI3G5jM8AHaDn?w=342&h=170&c=7&r=0&o=7&pid=1.7&rm=3",
      desc: "Check out the latest gadgets just landed in store.",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 5,
        px: 2,
        background:
          "linear-gradient(to bottom, #e0f7fa, #b2ebf2, #80deea)",
        color: "#0a3d62",
      }}
    >
      <Typography
        variant="h3"
        align="center"
        mb={5}
        fontWeight="bold"
      >
        Current Store Offers
      </Typography>

      <Grid container spacing={4}>
        {offers.map((offer, idx) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
            <Card
              sx={{
                height: "100%",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(6px)",
                borderRadius: 3,
                boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={offer.img}
                alt={offer.name}
              />

              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" fontWeight="bold" mb={1}>
                  {offer.name}
                </Typography>
                <Typography variant="body2">
                  {offer.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
