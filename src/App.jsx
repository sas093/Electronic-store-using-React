import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Products from "./Components/Products";
import Offers from "./Components/Offers";
import AboutUs from "./Components/AboutUs";
import Carts from "./Components/Carts";
import Admin from "./Components/Admin";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products isAdmin={isAdmin} />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/carts" element={<Carts />} />
        <Route path="/admin" element={<Admin setIsAdmin={setIsAdmin} />} />
      </Routes>
    </div>
  );
}
