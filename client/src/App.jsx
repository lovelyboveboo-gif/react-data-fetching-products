import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const PRODUCTS_URL = "http://localhost:4001/products";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  const getProducts = async () => {
    try {
      setStatus("loading");
      const response = await axios.get(PRODUCTS_URL);
      setProducts(response.data.data);
      setStatus("complete");
    } catch (error) {
      setStatus("failed");
    }
  };

  const deleteProduct = async (productId) => {
    try {
      setStatus("loading");
      await axios.delete(`${PRODUCTS_URL}/${productId}`);
      await getProducts();
    } catch (error) {
      setStatus("failed");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        {status === "loading" && <h1>Loading...</h1>}
        {status === "failed" && <h1>Fetching Error...</h1>}
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>Product name: {product.name}</h1>
              <h2>
                Product price: {product.price} <span>Baht</span>
              </h2>
              <p>Product description: {product.description}</p>
            </div>

            <button
              className="delete-button"
              disabled={status === "loading"}
              onClick={() => deleteProduct(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
