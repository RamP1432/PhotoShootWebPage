import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-container">
          <h1 className="logo">📸 Ankit Cinefilms</h1>
          <p className="tagline">Capturing Your Special Moments</p>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </div>
      <div className="hero-banner">
        <div className="hero-text">
          <h2>Professional Photography Services</h2>
          <p>Creating Beautiful Memories That Last a Lifetime</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
