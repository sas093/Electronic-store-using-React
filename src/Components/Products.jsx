import { useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function Products() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Smart Phone",
      price: 20000,
      img: "https://tse4.mm.bing.net/th/id/OIP.Qp1vN-uaD9s7wzWU8pPPeAHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 2,
      name: "Laptop",
      price: 55000,
      img: "https://th.bing.com/th/id/OIP.SOTvhVVezYMlLWP1srmqeQHaEJ?w=312&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 3,
      name: "LED TV",
      price: 40000,
      img: "https://th.bing.com/th/id/OIP.OFu4-VqTVH5AH9L1AU_rOQHaE7?w=276&h=183&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 4,
      name: "Washing Machine",
      price: 30000,
      img: "https://th.bing.com/th/id/OIP.kfJMF5s0xdzWPjgfDbtZlgHaE8?w=258&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 5,
      name: "Fridge",
      price: 15000,
      img: "https://th.bing.com/th/id/OIP.uwWpKwjfUQ_vonWNLoqkWwHaGl?w=249&h=220&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 6,
      name: "Home Appliance",
      price: 10000,
      img: "https://th.bing.com/th/id/OIP.AdpMF9DK94boECZrjM8MVgHaEK?w=296&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const submit = (e) => {
    e.preventDefault();

    if (editId) {
      setProducts(
        products.map((p) =>
          p.id === editId ? { ...p, name, price } : p
        )
      );
      setEditId(null);
    } else {
      setProducts([
        ...products,
        {
          id: products.length + 1,
          name,
          price,
          img: "https://th.bing.com/th/id/OIP.6Bqhr1srfieFtubrLwNLwAHaFR?w=276&h=197&c=7&r=0&o=7&pid=1.7&rm=3",
        },
      ]);
    }

    setName("");
    setPrice("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: 4,
        background: "linear-gradient(to right, #a1c4fd, #c2e9fb)",
      }}
    >
      <Typography variant="h4" align="center" mb={3} fontWeight="bold">
        Products
      </Typography>

      
      <Box
        component="form"
        onSubmit={submit}
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mb: 4,
          flexWrap: "wrap",
        }}
      >
        <TextField
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          label="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <Button type="submit" variant="contained">
          {editId ? "Update" : "Add"}
        </Button>
      </Box>


      <Grid container spacing={3}>
        {products.map((p) => {
          const offer = p.price - p.price * 0.1;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="150"
                  image={p.img}
                  alt={p.name}
                  sx={{ borderRadius: 2, mb: 1 }}
                />

                <CardContent>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography>₹{p.price}</Typography>
                  <Typography fontWeight="bold" color="success.main">
                    Offer: ₹{offer}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="center"
                    mt={2}
                  >
                    <Button
                      size="small"
                      color="warning"
                      variant="contained"
                      onClick={() => {
                        setEditId(p.id);
                        setName(p.name);
                        setPrice(p.price);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      variant="contained"
                      onClick={() =>
                        setProducts(
                          products.filter((x) => x.id !== p.id)
                        )
                      }
                    >
                      Delete
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
