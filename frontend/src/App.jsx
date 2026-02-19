import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Forgot from "./pages/Forgot.jsx";
import Reset from "./pages/Reset.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import Track from "./pages/Track.jsx";
import Notifications from "./pages/Notifications.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminProducts from "./pages/admin/AdminProducts.jsx";
import AdminCategories from "./pages/admin/AdminCategories.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminCoupons from "./pages/admin/AdminCoupons.jsx";
import { Protected, AdminOnly } from "./components/Protected.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    
    if (search !== "") navigate(`/?q=${encodeURIComponent(search)}`);
  }, [search]);

  return (
    <>
      <Nav onSearch={(q) => setSearch(q)} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot" element={<Forgot />} />
          <Route path="/reset" element={<Reset />} />

          <Route path="/cart" element={<Protected><Cart /></Protected>} />
          <Route path="/checkout" element={<Protected><Checkout /></Protected>} />
          <Route path="/orders" element={<Protected><Orders /></Protected>} />
          <Route path="/track/:id" element={<Protected><Track /></Protected>} />
          <Route path="/notifications" element={<Protected><Notifications /></Protected>} />

          <Route path="/admin" element={<AdminOnly><AdminDashboard /></AdminOnly>} />
          <Route path="/admin/orders" element={<AdminOnly><AdminOrders /></AdminOnly>} />
          <Route path="/admin/products" element={<AdminOnly><AdminProducts /></AdminOnly>} />
          <Route path="/admin/categories" element={<AdminOnly><AdminCategories /></AdminOnly>} />
          <Route path="/admin/users" element={<AdminOnly><AdminUsers /></AdminOnly>} />
          <Route path="/admin/coupons" element={<AdminOnly><AdminCoupons /></AdminOnly>} />
        </Routes>
      </div>
    </>
  );
}
