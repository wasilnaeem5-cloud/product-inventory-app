import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  // Framer Motion variant for the main container
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.2, // Start inputs after container appears
        staggerChildren: 0.1 // Stagger the inputs
      }
    }
  };

  return (
   <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      
      {/* Framer Motion wrapper for the login box */}
      <motion.div
        className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-200"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-3xl font-extrabold text-gray-900 text-center tracking-tight">
          Welcome Back
        </h2>

        {/* Login Form */}
        <form className="space-y-4" onSubmit={handleLogin}>
          
          {/* Email Input */}
          <motion.div variants={itemVariants}>
            <input
              name="email"
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500 text-gray-900 transition duration-150 ease-in-out"
            />
          </motion.div>

          {/* Password Input */}
          <motion.div variants={itemVariants}>
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500 text-gray-900 transition duration-150 ease-in-out"
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants}>
            <motion.button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              whileHover={{ scale: 1.03 }} // Small animation on hover
              whileTap={{ scale: 0.98 }} // Small animation on click
            >
              Log In Securely
            </motion.button>
          </motion.div>
        </form>

        {/* Sign Up Link */}
        <motion.p 
            className="text-center text-sm text-gray-600 pt-2"
            variants={itemVariants}
        >
          Don't have an account? 
          <a href="/signup" className="font-medium text-blue-600 hover:text-blue-500 ml-1 transition duration-150 ease-in-out">
            Sign Up Now
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}
