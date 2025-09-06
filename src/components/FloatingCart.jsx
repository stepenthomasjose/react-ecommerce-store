import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const FloatingCart = () => {
  const { cartItems, products } = useContext(StoreContext);

  // Count total items
  const totalItems = products.reduce((acc, product) => {
    return acc + (cartItems[product.id] || 0);
  }, 0);

  return (
    <Link
      to="/cart"
      className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition"
    >
      <div className="relative">
        <FaShoppingCart size={28} />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-2 py-0.5">
            {totalItems}
          </span>
        )}
      </div>
    </Link>
  );
};

export default FloatingCart;
