import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      // 1. ใส่เครื่องหมาย "" ครอบ URL และแก้ชื่อตัวแปร response ให้ตรงกัน
      const response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await axios.delete(`http://localhost:4001/products/${productId}`);
      const newProducts = products.filter((item) => item.id !== productId);
      setProducts(newProducts);
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {/* 2. ใช้ .map() วนลูปข้อมูลสินค้าออกมาทีละชิ้น */}
        {products.map((item) => (
          <div className="product" key={item.id}>
            <div className="product-preview">
              <img
                src={item.image}
                alt={item.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>Product name: {item.name}</h1>
              <h2>Product price: {item.price} Baht</h2>
              <p>Product description: {item.description}</p>
            </div>

            <button className="delete-button" onClick={() => deleteProduct(item.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
