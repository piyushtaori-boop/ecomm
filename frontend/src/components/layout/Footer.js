import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner container">
      <div className="footer-brand">
        <h2 className="footer-logo">Lumière</h2>
        <p className="footer-tagline">Curated fashion for the discerning wardrobe.</p>
        <div className="footer-socials">
          {['Instagram', 'Pinterest', 'TikTok'].map((s) => (
            <a key={s} href="#!" className="footer-social">{s}</a>
          ))}
        </div>
      </div>

      <div className="footer-cols">
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {['women', 'men', 'kids', 'accessories', 'sale'].map((c) => (
              <li key={c}><Link to={`/products?category=${c}`}>{c.charAt(0).toUpperCase() + c.slice(1)}</Link></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            {['Sizing Guide', 'Shipping & Returns', 'Care Instructions', 'Contact Us', 'FAQ'].map((i) => (
              <li key={i}><a href="#!">{i}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            {['About Us', 'Sustainability', 'Careers', 'Press', 'Affiliates'].map((i) => (
              <li key={i}><a href="#!">{i}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    <div className="footer-bottom container">
      <p>&copy; {new Date().getFullYear()} Lumière. All rights reserved.</p>
      <div className="footer-legal">
        <a href="#!">Privacy Policy</a>
        <a href="#!">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default Footer;
