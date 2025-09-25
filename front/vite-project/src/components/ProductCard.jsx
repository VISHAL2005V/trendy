import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate(); // for Buy Now redirect

  const handleBuyNow = () => {
    addToCart(product); // add the product to cart
    navigate("/checkout"); // redirect to checkout page
  };

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition flex flex-col justify-between">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain mb-2"
        />
        <h3 className="font-semibold mb-1">{product.title}</h3>
      </Link>
      <p className="font-bold mb-4">${product.price}</p>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
