import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "./redux/cartSlice";

function CartPage({ setPage }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>
      <p>Total items: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
      <p>Total cost: ${totalCost}</p>
      <div>
        {cartItems.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
            <img src={item.image} alt={item.name} style={{ width: "80px", marginRight: "10px" }} />
            <div style={{ flexGrow: 1 }}>
              <h3>{item.name}</h3>
              <p>${item.price}</p>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              <span style={{ margin: "0 10px" }}>{item.quantity}</span>
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            </div>
            <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
          </div>
        ))}
      </div>
      <button onClick={() => alert("Coming Soon!")}>Checkout</button>
      <button onClick={() => setPage("products")} style={{ marginLeft: "10px" }}>Continue Shopping</button>
    </div>
  );
}

export default CartPage;
