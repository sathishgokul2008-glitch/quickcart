// src/components/HomePage.jsx
import { useCart } from "../context/CartContext";
import { useSearchParams } from "react-router-dom";
import products from "../data/products"; // assume an array of products

const HomePage = () => {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>All Products</h1>
      {filtered.length === 0 && <p>No products found.</p>}
      <div className="product-list">
        {filtered.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;