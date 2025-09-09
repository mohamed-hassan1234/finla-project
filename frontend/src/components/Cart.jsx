import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  // 1. Load cart items from localStorage on component mount
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("products")) || [];

    const updatedItems = storedItems.map(item => ({
      ...item,
      quantity: 1, // start from 1
      stock: item.stock ? item.stock : item.quantity || 1, // max stock
    }));

    setCartItems(updatedItems);
  }, []);

  // 2. Save cart items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(cartItems));
  }, [cartItems]);

  // 3. Remove item from cart
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item._id !== id));
  };

  // 4. Increment quantity (cannot exceed stock)
  const increment = (id) => {
    setCartItems(items =>
      items.map(item =>
        item._id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
          : item
      )
    );
  };

  // 5. Decrement quantity (cannot go below 1)
  const decrement = (id) => {
    setCartItems(items =>
      items.map(item =>
        item._id === id
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
    );
  };

  // 6. Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl flex flex-col md:flex-row w-full max-w-6xl overflow-hidden">

        {/* Left Section - Cart Items */}
        <div className="md:w-2/3 p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Shopping Cart</h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <div className="space-y-6">
              {cartItems.map(item => (
                <div key={item._id} className="flex items-center justify-between border-b pb-4">

                  {/* Product Info */}
                  <div className="flex items-center space-x-4 w-1/2">
                    <img
                      src={`http://localhost:9009/uploads/${item.pImage}`}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg shadow"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-purple-600 font-medium">
                        ${item.price} x {item.quantity}
                      </p>
                      <p className="text-gray-700 font-semibold">
                        Total: ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">Stock available: {item.stock}</p>
                      <button
                        onClick={() => removeItem(item._id)}
                        className="text-red-500 text-sm hover:underline mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => decrement(item._id)}
                      className="px-3 py-1 border rounded hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() => increment(item._id)}
                      className={`px-3 py-1 border rounded hover:bg-gray-200 ${
                        item.quantity === item.stock ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      disabled={item.quantity === item.stock}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Section - Order Summary */}
        <div className="md:w-1/3 bg-gray-50 p-6">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h2>

          <div className="flex justify-between text-gray-700 mb-4">
            <span>ITEMS</span>
            <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>

          {/* Shipping */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">SHIPPING</label>
            <select className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-purple-400">
              <option>Choose delivery option</option>
              <option>Standard - Free</option>
              <option>Express - $10</option>
            </select>
          </div>

          {/* Promo Code */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">PROMO CODE</label>
            <div className="flex">
              <input
                type="text"
                placeholder="Enter your code"
                className="flex-1 border rounded-l-lg p-2 focus:ring-2 focus:ring-purple-400"
              />
              <button className="bg-purple-600 text-white px-4 rounded-r-lg hover:bg-purple-700">
                APPLY
              </button>
            </div>
          </div>

          {/* Total Cost */}
          <div className="flex justify-between text-lg font-semibold mb-6">
            <span>TOTAL COST</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
