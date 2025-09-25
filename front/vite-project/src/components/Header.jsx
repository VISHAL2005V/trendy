import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi"; // Hamburger icons

function Header() {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: "/home", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/try-on", label: "Try On" },
    { path: "/cart", label: `Cart (${cart.length})` },
    { path: "/logout", label: "Logout" }, // ✅ replaced Login/Register
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-4 shadow-lg sticky top-0 z-50"
    >
      <div className="flex justify-between items-center relative">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide hover:scale-105 transform transition duration-300"
        >
          Trendy<span className="text-yellow-300">Shop</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-lg font-medium">
          {links.map((link, i) => (
            <Link key={i} to={link.path} className="relative group">
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Hamburger Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>

        {/* ✅ Floating Cart Badge */}
        {cart.length > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full shadow-md"
          >
            {cart.length}
          </motion.div>
        )}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col mt-4 space-y-3 md:hidden text-lg font-medium"
        >
          {links.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className="bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}

export default Header;
