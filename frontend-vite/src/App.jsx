import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  // 5 USER IDs 
  const users = [
    { id: "6914610c744f2810d9056a1f", name: "User 1" },
    { id: "6914610c744f2810d9056a20", name: "User 2" },
    { id: "6914610c744f2810d9056a21", name: "User 3" },
    { id: "6914610c744f2810d9056a1d", name: "User 4" },
    { id: "6914610c744f2810d9056a1e", name: "User 5" }
  ];


  // // Default product fetch
  // useEffect(() => {
  //   async function fetchAllProducts() {
  //     try {
  //       const res = await fetch('/api/products'); // default API call
  //       const data = await res.json();
  //       setProducts(data);
  //     } catch (err) {
  //       console.error("❌ Default Product Fetch Error:", err);
  //     }
  //   }

  //   fetchAllProducts(); // component mount hone par call
  // }, []);

  // Recommendation fetch function
  async function loadRecommendedProducts(userId) {
    try {
      const res = await fetch(`/api/recommendation/final/${userId}`);
      const data = await res.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        setProducts([]); // fallback
      }
    } catch (err) {
      console.error(" Recommendation Fetch Error:", err);
    }
  }

  return (
    <>
      <Header />

      <main className="container">

        {/* USER DROPDOWN */}
        <div style={{ padding: "20px" }}>
          <label style={{ marginRight: "10px" }}>Select User:</label>

          <select
            value={selectedUser}
            onChange={(e) => {
              const userId = e.target.value;
              setSelectedUser(userId);

              if (userId) {
                loadRecommendedProducts(userId); // backend ko ID bhej raha
              }
              // else {
              //   fetch('/api/products')
              //     .then(res => res.json())
              //     .then(data => setProducts(data))
              //     .catch(err => console.error(err));
              // }
            }}
          >
            <option value="">-- Select User --</option>

            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {products.length === 0 && selectedUser && (
            <p>Loading recommended products...</p>
          )}
          {products.length === 0 && !selectedUser && (
            <p>👆 User select .</p>
          )}

          {products.map(p => (
            <ProductCard
              key={p._id}
              title={p.name}
              price={`₹${p.price}`}
              category={p.category}
              description={p.description}
              // img={p.image || "https://via.placeholder.com/200"}
              img={p.image || "https://loremflickr.com/300/200/product"}
            />

          ))}
        </div>

      </main>
    </>
  );
}


