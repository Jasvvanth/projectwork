import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import "./ProductListing.css";

const products = [
  { id: 1, name: "Fiddle Leaf Fig", price: 25, category: "Indoor", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb" },
  { id: 2, name: "Snake Plant", price: 15, category: "Indoor", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { id: 3, name: "Monstera", price: 30, category: "Indoor", image: "https://images.unsplash.com/photo-1574180045827-681f8a1a9622" },
  { id: 4, name: "Rose", price: 20, category: "Outdoor", image: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6" },
  { id: 5, name: "Lavender", price: 18, category: "Outdoor", image: "https://images.unsplash.com/photo-1518976024611-4864e0e0a9eb" },
  { id: 6, name: "Cactus", price: 10, category: "Succulent", image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6" },
];

function ProductListing() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-listing">
      {["Indoor", "Outdoor", "Succulent"].map((cat) => (
        <div key={cat}>
          <h2>{cat} Plants</h2>
          <div className="product-grid">
            {products
              .filter((p) => p.category === cat)
              .map((product) => (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>${product.price}</p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={cartItems.find((item) => item.id === product.id)}
                  >
                    {cartItems.find((item) => item.id === product.id)
                      ? "Added"
                      : "Add to Cart"}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListing;
