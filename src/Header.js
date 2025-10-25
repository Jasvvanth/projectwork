import React from "react";
import { useSelector } from "react-redux";

function Header({ setPage }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", background: "#4CAF50", color: "white" }}>
      <h2 style={{ cursor: "pointer" }} onClick={() => setPage("products")}>
        Houseplant Store
      </h2>
      <div style={{ cursor: "pointer" }} onClick={() => setPage("cart")}>
        🛒 {totalItems}
      </div>
    </header>
  );
}

export default Header;
