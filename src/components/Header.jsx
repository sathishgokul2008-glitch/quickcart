// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Header = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
    navigate(`/?search=${e.target.value}`);
  };

  return (
    <header>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/category/Electronics">Electronics</Link>
        <Link to="/category/Fashion">Fashion</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />
      </nav>
    </header>
  );
};

export default Header;