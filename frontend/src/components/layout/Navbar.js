import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const categories = [
    { label: 'Women', path: '/products?category=women' },
    { label: 'Men', path: '/products?category=men' },
    { label: 'Kids', path: '/products?category=kids' },
    { label: 'Accessories', path: '/products?category=accessories' },
    { label: 'Sale', path: '/products?category=sale' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        {/* Hamburger */}
        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>

        {/* Logo */}
        <Link to="/" className="nav-logo">Lumière</Link>

        {/* Desktop nav */}
        <ul className="nav-links">
          {categories.map((c) => (
            <li key={c.label}>
              <Link to={c.path} className={c.label === 'Sale' ? 'nav-link sale-link' : 'nav-link'}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          {user ? (
            <div className="nav-user-menu">
              <button className="nav-icon-btn nav-avatar" aria-label="Account">
                {user.name[0].toUpperCase()}
              </button>
              <div className="user-dropdown">
                <span className="dropdown-name">{user.name}</span>
                <Link to="/profile" className="dropdown-item">My Profile</Link>
                <Link to="/orders" className="dropdown-item">My Orders</Link>
                {isAdmin && <Link to="/admin" className="dropdown-item">Admin Dashboard</Link>}
                <button onClick={logout} className="dropdown-item dropdown-logout">Sign Out</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="nav-icon-btn" aria-label="Sign in">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>
          )}

          <Link to="/cart" className="nav-icon-btn nav-cart" aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="nav-search-bar">
          <form onSubmit={handleSearch} className="container">
            <input
              autoFocus
              type="text"
              placeholder="Search for styles, brands, products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="nav-search-input"
            />
            <button type="submit" className="nav-search-btn">Search</button>
            <button type="button" onClick={() => setSearchOpen(false)} className="nav-search-close">✕</button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          {categories.map((c) => (
            <Link key={c.label} to={c.path} className={`mobile-link ${c.label === 'Sale' ? 'sale-link' : ''}`}>
              {c.label}
            </Link>
          ))}
          <div className="mobile-divider" />
          {user ? (
            <>
              <Link to="/profile" className="mobile-link">My Profile</Link>
              <Link to="/orders" className="mobile-link">My Orders</Link>
              {isAdmin && <Link to="/admin" className="mobile-link">Admin</Link>}
              <button onClick={logout} className="mobile-link mobile-logout">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-link">Sign In</Link>
              <Link to="/register" className="mobile-link">Create Account</Link>
            </>
          )}
        </div>
      </div>
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}
    </nav>
  );
};

export default Navbar;
