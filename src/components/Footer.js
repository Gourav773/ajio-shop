import React from "react";
import "./Footer.css";

// Font Awesome CDN for icons
// Add this line in your public/index.html <head> section:
// <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" integrity="sha512-uQ7Y8xjMW+kg4CkkG+7rPjPq0wRMLv4FqA0MUrLJ6pNdcKQq8v0xv5bwv3Ah8pEn5VxHXpjE3h2HCzWmt8c7TA==" crossorigin="anonymous" referrerpolicy="no-referrer" />

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        {/* Brand Info */}
        <div className="footer-section">
          <h3>AJIO Men’s Wear</h3>
          <p>
            Explore stylish clothing for every occasion. Redefine your wardrobe with
            comfort, class, and creativity.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#offers">Offers</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-section">
          <h4>Customer Support</h4>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2025 AJIO Men’s Wear | Designed by Aditya Pise</p>
      </div>
    </footer>
  );
}

export default Footer;
