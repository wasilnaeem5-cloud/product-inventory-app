import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../firebase";
import { motion } from "framer-motion";

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    imageURL: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, price, category, stock, description, imageURL } = form;

    if (!name || !price || !category || !stock) {
      alert("Please fill at least name, price, category and stock");
      return;
    }
    if (isNaN(price) || isNaN(stock)) {
      alert("Price and Stock must be valid numbers");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "products"), {
        name,
        price: Number(price),
        category,
        stock: Number(stock),
        description,
        image: imageURL || null,
        userId: auth.currentUser.uid,
        createdAt: new Date()
      });

      alert("Product added successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error adding product: ", err);
      alert("Failed to add product. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
      >
        {/* Floating Gradient Circles for Decoration */}
        <div className="absolute -top-16 -left-16 w-40 h-40 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
          className="text-3xl font-extrabold text-gray-800 mb-6 text-center"
        >
          Add New Product
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/** Inputs with hover/focus effects */}
          {["name", "price", "category", "stock", "imageURL"].map((field, idx) => (
            <motion.input
              key={idx}
              type={field === "price" || field === "stock" ? "number" : "text"}
              name={field}
              placeholder={field === "imageURL" ? "Image URL (optional)" : field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              whileFocus={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
            />
          ))}

          <motion.textarea
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
            whileFocus={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
          />

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`w-full py-3 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            }`}
          >
            {loading ? "Adding..." : "Add Product"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
