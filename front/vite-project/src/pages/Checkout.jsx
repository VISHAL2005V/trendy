import React from "react";
import { Link } from "react-router-dom";

function Checkout() {
  return (
    <div className="container mx-auto p-4 text-center">
      <h2 className="text-2xl font-bold mb-4">Checkout Page</h2>
      <p>Checkout functionality coming soon!</p>
      <Link to="/products" className="text-blue-600 hover:underline">Continue Shopping</Link>
    </div>
  );
}

export default Checkout;
