import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contact Information</h3>
          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-label">Name:</span>
              <p className="contact-value">Ankit Sont</p>
            </div>
            <div className="contact-item">
              <span className="contact-label">📱 Contact:</span>
              <a href="tel:7007475280" className="contact-value">7007475280</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">📧 Email:</span>
              <a href="mailto:ankit@gmail.com" className="contact-value">ankit@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" className="social-link">Facebook</a>
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">WhatsApp</a>
            <a href="#" className="social-link">YouTube</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="quick-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Ankit Cinefilms. All rights reserved. | Professional Photography Services</p>
      </div>
    </footer>
  );
}

export default Footer;
