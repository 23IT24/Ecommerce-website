import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearAuth, getUser } from "../auth";

export default function Nav({ onSearch }) {
  const navigate = useNavigate();
  const user = getUser();

  function logout() {
    clearAuth();
    navigate("/login");
  }

  return (
    <div className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">Amazon Clone MVP</Link>
        <input
          className="search"
          placeholder="Search products..."
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch(e.target.value);
          }}
        />
      </div>

      <div className="nav-right">
        <Link to="/cart">Cart</Link>
        {user ? (
          <>
            <Link to="/orders">My Orders</Link>
            <Link to="/notifications">Notifications</Link>
            {user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
            <button className="btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign up</Link>
          </>
        )}
      </div>
    </div>
  );
}
