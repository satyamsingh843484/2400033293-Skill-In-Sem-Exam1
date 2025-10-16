import React, { useState } from "react";

export default function ProductListing() {
  // Step 1: Predefined product list
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Backpack", price: 800, category: "Bags" },
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Headphones", price: 1500, category: "Electronics" },
    { name: "Sling Bag", price: 600, category: "Bags" },
  ];

  // Step 2: State for selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Step 3: Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Step 4: Unique category list
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">🛍️ Product Listing</h1>

      {/* Category Filter */}
      <div className="flex justify-center gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div className="grid gap-4">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-600">Category: {product.category}</p>
            <p className="text-green-600 font-medium">₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
