import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, clearCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0)
    return (
      <div className="container mx-auto p-4 text-center">
        <h2 className="text-2xl mb-4">Your cart is empty</h2>
        <Link to="/products" className="text-blue-600 hover:underline">
          Go Shopping
        </Link>
      </div>
    );

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {/* ✅ Render each item */}
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      {/* ✅ Total & Actions */}
      <div className="mt-4 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ₹{total.toFixed(2)}</p>
        <div>
          <button
            onClick={clearCart}
            className="bg-red-500 text-white px-4 py-2 rounded mr-2 hover:bg-red-600"
          >
            Clear Cart
          </button>
          <Link
            to="/checkout"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
