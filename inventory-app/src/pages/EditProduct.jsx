import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebase"; // apna path
import { motion } from "framer-motion";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams(); // URL se product ID
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    imageURL: ""
  });

  // Fetch existing product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.userId !== auth.currentUser.uid) {
            alert("You are not authorized to edit this product.");
            navigate("/dashboard");
          } else {
            setForm({
              name: data.name,
              price: data.price,
              category: data.category,
              stock: data.stock,
              description: data.description || "",
              imageURL: data.image || ""
            });
          }
        } else {
          alert("Product not found!");
          navigate("/dashboard");
        }
      } catch (err) {
        console.error(err);
        alert("Error fetching product data");
      }
    };

    fetchProduct();
  }, [id, navigate]);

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
      const docRef = doc(db, "products", id);
      await updateDoc(docRef, {
        name,
        price: Number(price),
        category,
        stock: Number(stock),
        description,
        image: imageURL || null,
        updatedAt: new Date()
      });

      alert("Product updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to update product. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md bg-white rounded-lg shadow-lg p-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            name="price"
            type="text"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            name="category"
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            name="stock"
            type="text"
            placeholder="Stock quantity"
            value={form.stock}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            name="imageURL"
            type="text"
            placeholder="Image URL (optional)"
            value={form.imageURL}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <textarea
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 h-24"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"}`}
          >
            {loading ? "Updating..." : "Update Product"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
