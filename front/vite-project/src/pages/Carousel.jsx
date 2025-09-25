// src/components/Carousel.jsx
import React, { useEffect, useState } from "react";
import { getProducts } from "../services/api";

function Carousel() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    getProducts().then((data) => {
      // Get only image URLs
      setImages(data.map((p) => p.image));
    });
  }, []);

  return (
    <div className="overflow-hidden relative my-12">
      <div className="flex animate-scroll gap-4">
        {images.map((img, idx) => (
          <div key={idx} className="flex-shrink-0 w-20 h-20">
            <img
              src={img}
              alt="product"
              className="w-full h-full object-contain rounded-lg shadow-md"
            />
          </div>
        ))}
        {/* Repeat images to create infinite scroll effect */}
        {images.map((img, idx) => (
          <div key={`repeat-${idx}`} className="flex-shrink-0 w-20 h-20">
            <img
              src={img}
              alt="product"
              className="w-full h-full object-contain rounded-lg shadow-md"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
