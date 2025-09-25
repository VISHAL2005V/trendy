import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import CheckoutPage from "./pages/CheckoutPage";
import TryOnPage from "./pages/TryOnPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";
import Splash from "./pages/Splash"; // Splash page before Register/Login
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();

  // Pages where Header & Footer should be hidden
  const noHeaderFooter = ["/", "/login", "/register", "/splash"];
  const showHeaderFooter = !noHeaderFooter.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* ✅ Conditional Header */}
      {showHeaderFooter && <Header />}

      <main className="flex-1">
        <Routes>
          {/* ✅ Splash & Auth Routes */}
          <Route path="/" element={<Splash />} />
          <Route path="/splash" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />

          {/* ✅ Main Pages */}
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />

          {/* ✅ Cart & Checkout */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* ✅ Virtual Try-On */}
          <Route path="/try-on" element={<TryOnPage />} />

          {/* ✅ Redirect old /login or /register paths if user is already logged in */}
          <Route
            path="/auth-redirect"
            element={
              localStorage.getItem("user") ? <Navigate to="/home" /> : <Navigate to="/login" />
            }
          />

          {/* ✅ 404 Page */}
          <Route
            path="*"
            element={
              <h2 className="text-center mt-20 text-2xl font-semibold text-gray-700">
                🚫 Page Not Found
              </h2>
            }
          />
        </Routes>
      </main>

      {/* ✅ Conditional Footer */}
      {showHeaderFooter && <Footer />}
    </div>
  );
}

export default App;
