import React, { useState } from "react";

export default function TryOnPage() {
  const [productImageFile, setProductImageFile] = useState(null);
  const [userImageFile, setUserImageFile] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTryOn = async () => {
    if (!productImageFile || !userImageFile) {
      alert("Please upload both product and user image!");
      return;
    }

    setLoading(true);
    setResultImage(null);

    const formData = new FormData();
    formData.append("product_image", productImageFile);
    formData.append("user_image", userImageFile);

    try {
      const response = await fetch("http://127.0.0.1:5000/tryon", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Try-On failed!");

      const blob = await response.blob();
      setResultImage(URL.createObjectURL(blob));
    } catch (error) {
      console.error(error);
      alert("Try-On failed. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Virtual Try-On</h1>

      {/* Upload Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {/* Product Upload */}
        <div className="flex flex-col items-center bg-white p-4 rounded shadow-md w-64">
          <label className="mb-2 font-medium text-gray-700">Select Product</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProductImageFile(e.target.files[0])}
          />
          {productImageFile && (
            <img
              src={URL.createObjectURL(productImageFile)}
              alt="Product"
              className="mt-4 w-40 h-40 object-contain border rounded"
            />
          )}
        </div>

        {/* User Upload */}
        <div className="flex flex-col items-center bg-white p-4 rounded shadow-md w-64">
          <label className="mb-2 font-medium text-gray-700">Upload Your Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setUserImageFile(e.target.files[0])}
          />
          {userImageFile && (
            <img
              src={URL.createObjectURL(userImageFile)}
              alt="User"
              className="mt-4 w-40 h-40 object-contain border rounded"
            />
          )}
        </div>
      </div>

      {/* Try-On Button */}
      <button
        onClick={handleTryOn}
        disabled={loading}
        className={`mb-6 px-6 py-3 rounded font-semibold transition-all duration-300 ${
          loading
            ? "bg-gray-400 cursor-not-allowed text-white"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        {loading ? "Processing..." : "Try On"}
      </button>

      {/* Result Display */}
      {resultImage && (
        <div className="relative w-full max-w-md h-96 bg-white rounded shadow flex items-center justify-center overflow-hidden">
          <img
            src={resultImage}
            alt="Try-On Result"
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Optional: Placeholder for real-time webcam */}
      <div className="mt-6 w-full max-w-md h-96 bg-gray-200 rounded flex items-center justify-center text-gray-500">
        Real-time webcam preview will appear here (future upgrade)
      </div>
    </div>
  );
}
