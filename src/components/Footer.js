import React from "react";
import "./style/app.css"; // Assuming you will create a separate CSS file

// You will need to replace this with your actual logo component or image URL
import logo from './image.png'; 

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={logo} alt="NEXUS HMJ Logo" />
        </div>

        <div className="footer-links">
          <div className="links-column">
            <ul>
              <li><a href="/about">About us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/privacy">Privacy</a></li>
            </ul>
          </div>
          <div className="links-column">
            <ul>
              <li><a href="/blogs">Blogs</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/collaborate">Let's Collaborate</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-newsletter">
          <h3>Get in on the Fun</h3>
          <p>Subscribe and Stay in the Loop!</p>
          <div className="subscribe-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© All Rights Reserved, NEXUS HMJ MIDDLE EAST FZE LLC</p>
      </div>
    </footer>
  );
}

export default Footer;
