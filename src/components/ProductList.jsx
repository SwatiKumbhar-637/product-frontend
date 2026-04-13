import { deleteProduct } from "../services/api";

function ProductList({ products, onProductDeleted }) {
  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      onProductDeleted();
    } catch (error) {
      alert("Error deleting product!");
    }
  };

  return (
    <div className="list-container">
      <h2>Product List</h2>
      {products.length === 0 ? (
        <p className="empty">No products yet. Add one above!</p>
      ) : (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span className="price">₹{product.price}</span>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDelete(product.id)}
            >
              🗑️ Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;