import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function Landing() {
  const images = [
    "/images/bg1.jpg",
    "/images/bg2.0.jpg",
    "/images/bg3.jpg"
  ];

  const [index, setIndex] = useState(0);

  // Background Slider Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">

      {/* Background Slider */}
      <AnimatePresence>
        <motion.img
          key={index}
          src={images[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>

      {/* Content */}
      <div className="relative flex flex-col justify-center items-center h-full text-center px-4 text-white">

        {/* Title Animation */}
        <motion.h1
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
        >
          Product Inventory Management
        </motion.h1>

        {/* Typing Effect */}
        <motion.h2
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-3xl font-semibold mb-6 text-blue-300"
        >
          <Typewriter
            words={[
              "Add Products Easily",
              "Track Inventory in Real Time",
              "Manage Everything Smoothly",
              "Fast • Simple • Powerful"
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </motion.h2>

        {/* Buttons */}
       <div className="flex gap-4">
  <Link to="/login">
    <Button>Login</Button>
  </Link>

  <Link to="/signup">
    <Button className="bg-blue-700 w-[6.5em]">Sign Up</Button>
  </Link>
</div>

      </div>
    </div>
  );
}
