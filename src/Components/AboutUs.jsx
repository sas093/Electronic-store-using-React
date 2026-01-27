import { Box, Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";

export default function AboutUs() {
  const features = [
    {
      name: "Festival Offers",
      img: "https://images.unsplash.com/photo-1607082349566-187342175e2f",
      desc: "Diwali, Pongal, New Year discounts with special prices.",
    },
    {
      name: "Exchange Offer",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      desc: "Old mobile / laptop exchange for extra discounts.",
    },
    {
      name: "No Cost EMI",
      img: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b",
      desc: "Credit/Debit card EMI options available for all products.",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: 3,
        py: 6,
        background: "linear-gradient(to bottom right, #0f2027, #203a43, #2c5364)",
        color: "#fff",
      }}
    >
      <Typography
        variant="h3"
        align="center"
        sx={{
          mb: 6,
          color: "#ffeb3b",
          textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
          fontWeight: "bold",
        }}
      >
        About Our Store
      </Typography>

      <Grid container spacing={4}>
        {features.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 4,
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(15px)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                transition: "0.4s",
                "&:hover": {
                  transform: "translateY(-10px) scale(1.03)",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={item.img}
                alt={item.name}
                sx={{ borderRadius: "16px", m: 2 }}
              />

              <CardContent sx={{ textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{
                    color: "#ffeb3b",
                    fontWeight: "bold",
                    mb: 1,
                    textShadow: "1px 1px 4px rgba(0,0,0,0.6)",
                  }}
                >
                  {item.name}
                </Typography>

                <Typography variant="body2" sx={{ color: "#f1f1f1" }}>
                  {item.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
