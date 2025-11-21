import React, { useEffect, useState } from "react";
import { getAllProducts, addProduct, deleteProduct, updateProduct } from "../api/productApi.jsx";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY); // replace with your Stripe publishable key

const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", description: "", inStock: "", image: null });
  const [editId, setEditId] = useState(null);

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // -------------------- CRUD --------------------
  const fetchAllProducts = async () => {
    const res = await getAllProducts();
    setProducts(res.data);
  };

  useEffect(() => { fetchAllProducts(); }, []);

  const handleAdd = async () => {
    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("price", form.price);
    fd.append("description", form.description);
    fd.append("inStock", form.inStock);
    if (form.image) fd.append("image", form.image);

    await addProduct(fd);
    setForm({ title: "", price: "", description: "", inStock: "", image: null });
    fetchAllProducts();
  };

  const handleUpdate = async () => {
    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("price", form.price);
    fd.append("description", form.description);
    fd.append("inStock", form.inStock);
    if (form.image) fd.append("image", form.image);

    await updateProduct(editId, fd);
    setEditId(null);
    setForm({ title: "", price: "", description: "", inStock: "", image: null });
    fetchAllProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchAllProducts();
  };

  // -------------------- CART --------------------
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p._id === product._id);
      if (exists) return prev.map(p => p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(p => p._id !== id));
 const handleCheckout = async () => {
  try {
    const line_items = cart.map(item => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.title },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    // Call your backend to create a Stripe session
    const response = await fetch(import.meta.env.VITE_STRIPE_SESSION, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ line_items }),
    });

    const session = await response.json();

    // Redirect using window.location.href
    window.location.href = session.url; // session.url comes from your backend
  } catch (err) {
    console.error("Stripe checkout error:", err);
  }
};
  


  return (
    <>
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">🛒 Product Dashboard</h1>

      {/* ---------------- ADD / UPDATE FORM ---------------- */}
      <div className="max-w-xl mx-auto bg-white shadow-lg border border-gray-200 p-6 rounded-2xl mb-12">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">{editId ? "Update Product" : "Add New Product"}</h2>
        <div className="space-y-3">
          <input type="text" placeholder="Product Title" className="border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input type="number" placeholder="Price" className="border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <textarea placeholder="Description" className="border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input type="number" placeholder="In Stock" className="border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.inStock} onChange={(e) => setForm({ ...form, inStock: e.target.value })} />
          <input type="file" className="border w-full p-3 rounded-lg bg-gray-50 focus:outline-none" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />

          {editId ? (
            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition" onClick={handleUpdate}>Update Product</button>
          ) : (
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition" onClick={handleAdd}>Add Product</button>
          )}
        </div>
      </div>

      {/* ---------------- PRODUCT LIST ---------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {products.map((p) => (
          <div key={p._id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4">
            <img src={p.imageUrl} alt={p.title} className="w-full h-44 object-cover rounded-xl" />
            <h2 className="text-xl font-semibold text-gray-800 mt-3">{p.title}</h2>
            <p className="text-gray-600 text-sm mt-1">{p.description}</p>
            <p className="text-blue-600 font-bold mt-2">Rs. {p.price}</p>
            <p className={`mt-1 text-sm font-semibold ${p.inStock ? "text-green-600" : "text-red-500"}`}>{p.inStock ? "In Stock" : "Out of Stock"}</p>

            <div className="flex justify-between mt-5">
              <button onClick={() => handleDelete(p._id)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">Delete</button>
              <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition" onClick={() => { setEditId(p._id); setForm({ title: p.title, price: p.price, description: p.description, inStock: p.inStock, image: null }); }}>Update</button>
            </div>

            <button onClick={() => addToCart(p)} className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">Add to Cart</button>
          </div>
        ))}
      </div>

      {/* ---------------- CART MODAL ---------------- */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 relative">
            <h2 className="text-xl font-bold mb-4">🛒 Your Cart</h2>
            <button className="absolute top-4 right-4 text-gray-600" onClick={() => setShowCart(false)}>✖</button>

            {cart.map(item => (
              <div key={item._id} className="flex justify-between mb-3">
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p>Qty: {item.quantity}</p>
                </div>
                <p>${item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item._id)} className="text-red-500 ml-2">Remove</button>
              </div>
            ))}

            <button onClick={handleCheckout} className="w-full bg-green-600 text-white py-3 rounded-lg mt-4 hover:bg-green-700 transition">Checkout</button>
          </div>
        </div>
      )}

      {/* Open Cart Button */}
      <button onClick={() => setShowCart(true)} className="fixed bottom-6 right-6 bg-purple-600 text-white py-3 px-5 rounded-full shadow-lg hover:bg-purple-700 transition">🛒 Cart ({cart.length})</button>
    </>
  );
};

export default Products;
