import { useState } from "react";
import { addProduct } from "../services/api";

function ProductForm({ onProductAdded }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price) {
      alert("Please fill all fields!");
      return;
    }
    try {
      await addProduct({ name, description, price: parseFloat(price) });
      setName("");
      setDescription("");
      setPrice("");
      onProductAdded();
    } catch (error) {
      alert("Error adding product!");
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">➕ Add Product</button>
      </form>
    </div>
  );
}

export default ProductForm;