import { useState } from 'react'; // ← Add this import
import Header from './components/Header';
import ProductList from './components/ProductList';
import { products } from './data/products';
import './styles/App.css';

function App() {
  // TODO: Add state for cart items (array)
  // Hint: const [cart, setCart] = useState([]);
  
  // TODO: Add state for cart visibility (boolean)
  // Hint: const [isCartOpen, setIsCartOpen] = useState(false);

  // TODO: Create addToCart function
  // This function should:
  // 1. Check if item already exists in cart
  // 2. If yes, increase quantity
  // 3. If no, add new item with quantity 1
  
  // TODO: Create removeFromCart function
  // This function should filter out the item by id
  
  // TODO: Create updateQuantity function
  // This function should update the quantity of a specific item
  
  // TODO: Create toggleCart function
  // This function should toggle isCartOpen between true/false

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <ProductList products={products} />
      </main>
    </div>
  );
}

export default App;