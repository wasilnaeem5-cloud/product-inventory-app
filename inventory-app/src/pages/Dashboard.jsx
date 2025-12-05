import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionLink = motion(Link);

export default function Dashboard() {
  const [products, setProducts] = useState([]);

  // Fetch products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      const snap = await getDocs(collection(db, "products"));
      setProducts(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));
    setProducts(products.filter((p) => p.id !== id));
  };

  // Logout
  const handleLogout = () => signOut(auth);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08 // Products appear quickly one after the other
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* NAVBAR */}
      <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="flex justify-between items-center bg-gradient-to-r from-white via-gray-500 to-white shadow-xl p-6 rounded-2xl"
>
  <motion.h1
    initial={{ scale: 0.95 }}
    animate={{ scale: 1 }}
    transition={{ type: "spring", stiffness: 150, damping: 12 }}
    className="text-3xl font-extrabold text-gray-800 tracking-wide"
  >
    Dashboard
  </motion.h1>

  <div className="flex items-center gap-4">
    <MotionLink
      to="/add-product"
      whileHover={{ scale: 1.05, rotate: 1 }}
      whileTap={{ scale: 0.95 }}
      className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 font-semibold"
    >
      + Add Product
    </MotionLink>

    <motion.button
      onClick={handleLogout}
      whileHover={{ scale: 1.05, rotate: -1 }}
      whileTap={{ scale: 0.95 }}
      className="px-5 py-2 bg-red-500 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 font-semibold"
    >
      Logout
    </motion.button>
  </div>
</motion.div>

      {/* PRODUCT LIST */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
  {products.map((product, index) => (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-xl overflow-hidden border border-gray-200"
    >
      <div className="overflow-hidden">
        <img
          src={product.image || "https://via.placeholder.com/200"}
          alt="Product"
          className="w-full h-48 object-cover object-center transform hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-5">
        <h2 className="text-2xl font-semibold text-gray-800 truncate">{product.name}</h2>
        <p className="text-lg text-gray-700 mt-1 font-medium">Price: ${product.price}</p>
        <p className="text-gray-500 mt-1">Category: {product.category}</p>
        <p className="text-gray-500">Stock: {product.stock}</p>
        <p className="text-gray-800 mt-2 text-sm line-clamp-3">
            Description :{product.description}</p>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <Link
            to={`/edit-product/${product.id}`}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Edit
          </Link>

          <button
            onClick={() => handleDelete(product.id)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Delete
          </button>
        </div>
      </div>
    </motion.div>
        ))}
      </div>
    </div>
  );
}
