import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCred.user, {
        displayName: name,
      });

      alert("Signup Successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };
  const itemVariants = {
    hidden: { x: -20, opacity: 0 }, // Animation starting from the left
    visible: { x: 0, opacity: 1 }
  };

  // Framer Motion variant for the main container
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delayChildren: 0.2, // Start inputs after container appears
        staggerChildren: 0.1 // Stagger the inputs
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      
      {/* Framer Motion wrapper for the signup box */}
      <motion.div
        className="w-full max-w-lg p-10 space-y-8 bg-white rounded-xl shadow-2xl border border-gray-100"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-4xl font-extrabold text-gray-900 text-center tracking-tight">
          Create Your Account
        </h2>
        <p className="text-center text-gray-600">Start your journey with us today!</p>

        {/* Signup Form */}
        <form className="space-y-6" onSubmit={handleSignup}>
          
          {/* Full Name Input */}
          <motion.div variants={itemVariants}>
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 placeholder-gray-500 text-gray-900 transition duration-150 ease-in-out"
            />
          </motion.div>

          {/* Email Input */}
          <motion.div variants={itemVariants}>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 placeholder-gray-500 text-gray-900 transition duration-150 ease-in-out"
            />
          </motion.div>

          {/* Password Input */}
          <motion.div variants={itemVariants}>
            <input
              name="password"
              type="password"
              placeholder="Secure Password (min. 8 chars)"
              value={password}
              onChange={handleChange}
              required
              minLength={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 placeholder-gray-500 text-gray-900 transition duration-150 ease-in-out"
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants}>
            <motion.button
              type="submit"
              className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              whileHover={{ scale: 1.03 }} // Small animation on hover
              whileTap={{ scale: 0.98 }} // Small animation on click
            >
              Get Started
            </motion.button>
          </motion.div>
        </form>

        {/* Login Link */}
        <motion.p 
            className="text-center text-sm text-gray-600 pt-4"
            variants={itemVariants}
        >
          Already have an account? 
          <a href="/login" className="font-medium text-green-600 hover:text-green-500 ml-1 transition duration-150 ease-in-out">
            Log In here
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}
