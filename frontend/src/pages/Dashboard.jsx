// src/Dashboard.jsx
import React, { useState } from "react";
import Product from "../components/Product";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const menuItems = [
    { name: "Home", icon: "🏠" },
    { name: "Product", icon: "👤" },
    { name: "Messages", icon: "💬" },
    { name: "Settings", icon: "⚙️" },
    { name: "Logout", icon: "🚪" },
  ];

  // Function to render tab content
  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
         <h1>Welcome man</h1>
        );

      case "Product":
        return (
          <Product/>
        );

      case "Messages":
        return (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Messages</h2>
            <p className="text-gray-600">Check and reply to your messages here.</p>
          </div>
        );

      case "Settings":
        return (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Settings</h2>
            <p className="text-gray-600">
              Customize your preferences and configurations.
            </p>
          </div>
        );

      case "Logout":
        return (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Logout</h2>
            <p className="text-gray-600">You have been logged out.</p>
          </div>
        );

      default:
        return (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold">Unknown Tab</h2>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 w-64 h-full bg-white shadow-lg flex flex-col">
        <div className="text-2xl font-bold text-center py-6 border-b">
          Dashboard
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center w-full px-4 py-2 rounded-lg text-left font-medium transition ${
                activeTab === item.name
                  ? "bg-yellow-500 text-white"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6">{activeTab}</h1>
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
