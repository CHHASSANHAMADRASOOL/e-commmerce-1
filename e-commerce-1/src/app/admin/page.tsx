"use client";

import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Business Laptop", price: 1200, stock: 10 },
    { id: 2, name: "Premium Headphones", price: 350, stock: 25 },
      { id: 3, name: "iPhone 14 Pro", price: 500, stock: 15 },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const addProduct = () => {
    if (!name || !price || !stock) return;

    const newProduct: Product = {
      id: Date.now(),
      name,
      price: Number(price),
      stock: Number(stock),
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setStock("");
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-extrabold mb-12 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>

        {/* Add Product Section */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-12 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none"
            />
          </div>

          <button
            onClick={addProduct}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Add Product
          </button>
        </div>

        {/* Product List */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6">All Products</h2>

          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center bg-gray-900/60 p-4 rounded-xl"
              >
                <div>
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-gray-400">
                    Price: ${product.price} | Stock: {product.stock}
                  </p>
                </div>

                <button
                  onClick={() => deleteProduct(product.id)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}