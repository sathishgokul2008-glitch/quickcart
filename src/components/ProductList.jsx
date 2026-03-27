import ProductCard from "./ProductCard";
import products from "../data/products";
import "../styles/ProductList.css";

function ProductList() {
  return (
    <div className="product-grid">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}

export default ProductList;