import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import axios from "axios";

function Logout() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/logout", { email, password });

      if (res.data.success) {
        localStorage.removeItem("user");
        clearCart();
        setMessage("✅ Account deleted & logged out!");
        setTimeout(() => navigate("/register"), 1500);
      } else {
        setMessage("❌ " + res.data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Server error!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 animate-gradient-x">
      <div className="bg-white backdrop-blur-md bg-opacity-80 p-10 rounded-3xl shadow-2xl w-96 transition transform hover:scale-105">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center tracking-wide">
          Logout & Delete Account
        </h2>

        <form onSubmit={handleLogout} className="space-y-5">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition transform"
          >
            Logout & Delete
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center font-medium text-gray-700 animate-pulse">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Logout;
