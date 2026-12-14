import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const response = await axios.get("http://localhost:4001/products");
    setProducts(response.data.data);
  }

  async function deleteProduct(id) {
    await axios.delete(`http://localhost:4001/products/${id}`);
    getProducts();
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {products.map((product) => (
      <div key={product.id}>
        <div className="product-list">
          <div className="product">
            <div className="product-preview">
            <img
              src="https://via.placeholder.com/350/350"
              alt="some product"
              width="350"
              height="350"
            />
            </div>
            <div className="product-detail">
                <h1>Product name: {product.name}</h1>
                <h2>Product price: {product.price} Baht</h2>
                <p>Product description: {product.description}</p>
            </div>
            <button className="delete-button" onClick={() => deleteProduct(product.id)}>x</button>
          </div>
        </div>
      </div>
        ))}
    </div>
  );
}

export default App;
