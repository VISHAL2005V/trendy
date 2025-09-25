import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartItem({ item }) {
  const { addToCart, decreaseQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded shadow mb-2">
      {/* Product Info */}
      <div className="flex items-center">
        <img
          src={item.image}
          alt={item.title}
          className="h-16 w-16 object-contain mr-4"
        />
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-gray-600">Price: ₹{item.price}</p>
          <p className="font-bold">
            Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          −
        </button>
        <span className="px-3 font-semibold">{item.quantity}</span>
        <button
          onClick={() => addToCart(item, 1)}
          className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
        >
          +
        </button>
      </div>

      {/* Remove Completely */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 ml-3"
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
