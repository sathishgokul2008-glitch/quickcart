// src/components/CategoryPage.jsx
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";

const CategoryPage = () => {
  const { category } = useParams();
  const { addToCart } = useCart();

  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h1>{category} Products</h1>
      {filtered.length === 0 && <p>No products in this category.</p>}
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

export default CategoryPage;