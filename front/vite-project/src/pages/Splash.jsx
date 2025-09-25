import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

function Splash() {
  const navigate = useNavigate();
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    // Redirect to register page after 10 seconds
    const timer = setTimeout(() => {
      navigate("/register");
    }, 10000); // 10000ms = 10s

    // Update window size for Confetti
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [navigate]);

  const circles = Array.from({ length: 8 }); // more floating circles for extra animation

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 overflow-hidden">
      {/* Rotating background large circle */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
        className="absolute w-[900px] h-[900px] bg-white opacity-10 rounded-full -top-64 -left-64"
      ></motion.div>

      {/* Floating small circles */}
      {circles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, -40, 0], x: [0, 30, -30, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: i * 0.3,
          }}
          className="absolute w-5 h-5 bg-white rounded-full opacity-30"
          style={{ top: `${10 + i * 12}%`, left: `${10 + i * 15}%` }}
        ></motion.div>
      ))}

      {/* Splash content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center z-10"
      >
        <motion.h1
          className="text-6xl font-extrabold text-white mb-4 tracking-wider"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Trendy Shop
        </motion.h1>
        <motion.p
          className="text-white text-lg mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        >
          Discover the latest fashion trends effortlessly!
        </motion.p>
      </motion.div>

      {/* Confetti effect */}
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={70}
        gravity={0.2}
        recycle={false}
        colors={["#F472B6", "#EC4899", "#DB2777", "#9333EA", "#C084FC"]}
      />
    </div>
  );
}

export default Splash;
