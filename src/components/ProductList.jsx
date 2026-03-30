import ProductCard from "./ProductCard";

// Dummy products (or use your API data)
const products = [
  { id: 1, name: "Shoes", price: 1000, image: "https://via.placeholder.com/150" },
  { id: 2, name: "T-Shirt", price: 500, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Watch", price: 2000, image: "https://via.placeholder.com/150" }
];

function ProductList({ onAddToCart }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;