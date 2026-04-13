import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import { getAllProducts } from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data);
    } catch (error) {
      alert("Cannot connect to backend!");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="app">
      <h1>🛒 Product Manager</h1>
      <ProductForm onProductAdded={fetchProducts} />
      <ProductList products={products} onProductDeleted={fetchProducts} />
    </div>
  );
}

export default App;