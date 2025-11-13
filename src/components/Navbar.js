import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">AJIO<span>Men</span></div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#offers">Offers</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <input type="text" placeholder="Search for styles, brands..." className="search-bar" />
    </nav>
  );
}

export default Navbar;
