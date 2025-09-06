import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { FaTrashAlt } from "react-icons/fa";

const Cart = () => {
  const { cartItems, products, addToCart, removeFromCart } =
    useContext(StoreContext);

  // Calculate total cart price
  const totalPrice = products.reduce((acc, product) => {
    if (cartItems[product.id]) {
      return acc + product.price * cartItems[product.id];
    }
    return acc;
  }, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h1>

      {/* Table Header */}
      <div className="grid grid-cols-6 font-semibold text-gray-700 border-b pb-3">
        <p className="col-span-2">Item</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      {/* Cart Items */}
      {products.map((item) => {
        if (cartItems[item.id] > 0) {
          return (
            <div
              key={item.id}
              className="grid grid-cols-6 items-center py-4 border-b text-gray-700"
            >
              {/* Item Image + Title */}
              <div className="flex items-center gap-4 col-span-2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-contain"
                />
                <p className="font-medium line-clamp-2">{item.title}</p>
              </div>

              {/* Price */}
              <p>${item.price.toFixed(2)}</p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <p>{cartItems[item.id]}</p>
                <button
                  onClick={() => addToCart(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              {/* Total */}
              <p>${(item.price * cartItems[item.id]).toFixed(2)}</p>

              {/* Remove button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <FaTrashAlt />
              </button>
            </div>
          );
        }
        return null;
      })}

      {/* Cart Summary */}
      {totalPrice > 0 ? (
        <div className="flex justify-between items-center mt-8">
          <h2 className="text-xl font-semibold">
            Total: ${totalPrice.toFixed(2)}
          </h2>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
            Proceed to Checkout
          </button>
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10 text-lg">
          Your cart is empty 🛒
        </p>
      )}
    </div>
  );
};

export default Cart;
