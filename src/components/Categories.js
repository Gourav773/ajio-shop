import React from "react";
import "./Categories.css";

function Categories() {
 const categories = [
  {
    name: "Casual Wear",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Formal Wear",
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sports Wear",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Winter Collection",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
];


  return (
    <section className="categories" id="categories">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((cat, i) => (
          <div className="category-card" key={i}>
            <img src={cat.img} alt={cat.name} />
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
