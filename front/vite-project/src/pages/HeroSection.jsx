import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/api";

function HeroSection() {
  const [offers, setOffers] = useState([]);
  const discountTexts = [
    "Up to 50% off on trending products!",
    "Limited time offer: Buy 1 Get 1 Free!",
    "Extra 20% discount for new users!",
    "Flash Sale: Prices slashed today!",
    "Hurry! Free shipping on orders above $50!"
  ];
  const [currentDiscount, setCurrentDiscount] = useState(0);

  useEffect(() => {
    getProducts().then((data) => {
      // Take first 5 products as offer images
      setOffers(data.slice(0, 5));
    });

    // Rotate discounts every 2.5 seconds
    const interval = setInterval(() => {
      setCurrentDiscount((prev) => (prev + 1) % discountTexts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden h-[500px] flex flex-col items-center justify-center mb-12 rounded-lg">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-slow"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white drop-shadow-lg animate-fadeInUp">
          Welcome to TrendyShop
        </h1>

        {/* Rotating Discount Paragraph */}
        <p className="text-lg md:text-xl mb-6 text-white drop-shadow-md animate-fadeInOut">
          {discountTexts[currentDiscount]}
        </p>

        <Link
          to="/products"
          className="inline-block bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 animate-bounce"
        >
          Shop Now
        </Link>

        {/* Offer Image Carousel */}
        <div className="mt-8 overflow-hidden w-full max-w-lg mx-auto border-t border-b border-white py-4">
          <div className="flex animate-scroll-ticker gap-4">
            {offers.map((product, idx) => (
              <div key={idx} className="flex-shrink-0 w-32 h-32 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {/* Repeat to create infinite scroll */}
            {offers.map((product, idx) => (
              <div key={`repeat-${idx}`} className="flex-shrink-0 w-32 h-32 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
