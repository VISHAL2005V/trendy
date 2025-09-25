import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const { cart, removeFromCart, setCart, buyNowItem, setBuyNowItem } =
    useContext(CartContext);
  const navigate = useNavigate();
  const [total, setTotal] = useState(0);
  const [showQRCode, setShowQRCode] = useState(false);

  // ✅ Items to checkout: either Buy Now single product or all cart items
  const itemsToCheckout = buyNowItem ? [buyNowItem] : cart;

  // ✅ Calculate total price
  useEffect(() => {
    const sum = itemsToCheckout.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(sum);
  }, [itemsToCheckout]);

  const handlePayment = () => {
    setShowQRCode(true);
  };

  const handlePaymentSuccess = () => {
    alert("✅ Payment successful! Thank you for your purchase.");

    if (buyNowItem) {
      setBuyNowItem(null); // clear Buy Now product
    } else {
      setCart([]); // clear full cart
    }
    navigate("/"); // redirect to home
  };

  // ✅ Remove product
  const handleRemove = (productId) => {
    if (buyNowItem) {
      setBuyNowItem(null); // remove single buy-now product
    } else {
      removeFromCart(productId); // use context function
    }
  };

  // ✅ If no items to checkout
  if (itemsToCheckout.length === 0)
    return (
      <div className="container mx-auto p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">No items to checkout</h2>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700"
        >
          Continue Shopping
        </button>
      </div>
    );

  // ✅ Generate UPI link for QR code
  const upiLink = `upi://pay?pa=rishivishal2005@okaxis&pn=TrendyShop&am=${total.toFixed(
    2
  )}&cu=INR`;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* Product List */}
      <div className="space-y-6 mb-6">
        {itemsToCheckout.map((product) => (
          <div
            key={product.id}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 border rounded-lg p-4 shadow"
          >
            {/* Product Image */}
            <div className="flex flex-col items-center">
              <img
                src={product.image}
                alt={product.title}
                className="w-full md:w-[300px] h-[300px] object-contain rounded-lg shadow-lg"
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-bold">{product.title}</h2>
              <div className="flex items-center gap-4">
                <p className="text-lg font-bold text-green-700">
                  ₹{product.price}
                </p>
                <p className="line-through text-gray-400">
                  ₹{Math.floor(product.price * 1.2)}
                </p>
                <p className="text-red-500 font-semibold">46% off</p>
              </div>
              <p className="text-sm text-gray-600">
                Quantity: {product.quantity}
              </p>

              {/* ✅ Remove Button */}
              <button
                onClick={() => handleRemove(product.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-300 text-sm font-semibold w-full md:w-auto"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center text-xl font-bold mb-6">
        <p>Total Amount:</p>
        <p>₹{total.toFixed(2)}</p>
      </div>

      {/* Payment Section */}
      <div className="flex flex-col md:flex-row gap-4">
        {!showQRCode ? (
          <button
            onClick={handlePayment}
            className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 text-lg font-semibold w-full md:w-auto"
          >
            {buyNowItem ? "Buy Now" : "Pay Now"}
          </button>
        ) : (
          <div className="flex flex-col items-center gap-3 w-full md:w-auto">
            <p className="text-center text-gray-700">
              Scan QR code to pay ₹{total.toFixed(2)}
            </p>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                upiLink
              )}`}
              alt="QR Code"
              className="w-48 h-48"
            />
            <button
              onClick={handlePaymentSuccess}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 text-lg font-semibold"
            >
              Payment Completed
            </button>
          </div>
        )}

        {/* Continue Shopping Button */}
        <button
  onClick={() => navigate("/products")}
  className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-all duration-300 text-sm font-semibold"
>
  Continue Shopping
</button>

      </div>
    </div>
  );
}

export default CheckoutPage;
