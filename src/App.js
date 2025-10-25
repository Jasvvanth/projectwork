import React, { useState } from "react";
import "./App.css";
import ProductListing from "./ProductListing"; // Your product listing component
import CartPage from "./CartPage"; // Your shopping cart page component
import Header from "./Header"; // Header component with cart icon/navigation

function App() {
  // Page state: "landing", "products", or "cart"
  const [page, setPage] = useState("landing");

  // Landing Page
  if (page === "landing") {
    return (
      <div className="landing">
        <div className="overlay">
          <h1>Houseplant Store 🌱</h1>
          <p>Discover beautiful plants to bring life into your home.</p>
          <button onClick={() => setPage("products")}>
            Get Started
          </button>
        </div>
      </div>
    );
  }

  // Product Listing Page
  if (page === "products") {
    return (
      <>
        <Header setPage={setPage} />
        <ProductListing />
      </>
    );
  }

  // Cart Page
  if (page === "cart") {
    return (
      <>
        <Header setPage={setPage} />
        <CartPage setPage={setPage} />
      </>
    );
  }
}

export default App;
