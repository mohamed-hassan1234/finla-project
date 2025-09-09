import React, { useState, useEffect } from "react";
import axios from "axios";

const GetProducts = () => {
  const [products, setProducts] = useState([]);
  const API_URL = "http://localhost:9009";

  // Fetch products
  useEffect(() => {
    axios
      .get(`${API_URL}/products`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.log("Error fetching products:", err));
  }, []);

  // Handle Add to Cart
  const addToCart = (product) => {
    console.log("Added to cart:", product.name);
    alert(`${product.name} added to cart!`);
    // Here you can later integrate cart functionality
  };

  const handleLocalStorage = (data) => {
    // Always use the same key, e.g. "products"
    const newData = JSON.parse(localStorage.getItem("products")) || [];

    // Check if the product already exists
    const existData = newData.some((item) => item._id === data._id);

    if (!existData) {
      newData.push(data);
      localStorage.setItem("products", JSON.stringify(newData));
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Product Image */}
            <img
              src={
                p.pImage
                  ? `${API_URL}/uploads/${p.pImage}`
                  : "https://via.placeholder.com/300"
              }
              alt={p.name}
              className="w-full h-64 object-cover"
            />

            {/* Product Info */}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{p.name}</h2>
              <p className="text-gray-700 mb-2">{p.desc}</p>
              <p className="text-gray-900 font-bold mb-1">${p.price}</p>
              <p className="text-gray-600 mb-3">Quantity: {p.quantity}</p>
              <p
                className={`mb-3 font-semibold ${
                  p.status === "available" ? "text-green-600" : "text-red-600"
                }`}
              >
                {p.status.toUpperCase()}
              </p>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleLocalStorage(p)}
                disabled={p.status === "out of stock"}
                className={`w-full py-2 rounded transition-colors duration-300 ${
                  p.status === "available"
                    ? "bg-blue-500 text-white hover:bg-blue-600"
                    : "bg-gray-500 text-white line-through cursor-not-allowed"
                }`}
              >
                {p.status === "available" ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No products available.</p>
      )}
    </div>
  );
};

export default GetProducts;
