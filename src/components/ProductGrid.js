import React from "react";
import "./ProductGrid.css";

function ProductGrid() {
  const products = [
    { name: "Denim Jacket", price: "₹1,999", img: "https://images.unsplash.com/photo-1585386959984-a4155223f3e0" },
    { name: "Slim Fit Shirt", price: "₹1,299", img: "https://images.unsplash.com/photo-1622495890650-0f8b1e11b0a1" },
    { name: "Casual Sneakers", price: "₹2,499", img: "https://images.unsplash.com/photo-1606813902919-42b6b48b6b5b" },
    { name: "Classic Blazer", price: "₹3,499", img: "https://images.unsplash.com/photo-1520975918318-4e6c56f3a6b3" },
  ];

  return (
    <section className="products" id="products">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductGrid;
