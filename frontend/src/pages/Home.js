import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/product/ProductCard';
import './Home.css';

const categories = [
  { label: 'Women', path: '/products?category=women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600', color: '#f0ece7' },
  { label: 'Men', path: '/products?category=men', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600', color: '#e8e4df' },
  { label: 'Accessories', path: '/products?category=accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600', color: '#f5f0eb' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [f, n] = await Promise.all([
          API.get('/products?featured=true&limit=4'),
          API.get('/products?isNew=true&limit=4'),
        ]);
        setFeatured(f.data.products);
        setNewArrivals(n.data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home page-wrapper">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">New Season Arrivals</p>
          <h1 className="hero-title">
            Dressed in<br /><em>Intention</em>
          </h1>
          <p className="hero-subtitle">
            Curated pieces for those who consider what they wear — and why.
          </p>
          <div className="hero-ctas">
            <Link to="/products" className="btn btn-primary">Explore Collection</Link>
            <Link to="/products?category=sale" className="btn btn-outline">Shop Sale</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900" alt="Fashion editorial" />
        </div>
      </section>

      {/* Category grid */}
      <section className="section container">
        <p className="section-subtitle">Explore by Category</p>
        <h2 className="section-title">Shop the Edit</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.label} to={cat.path} className="category-card" style={{ background: cat.color }}>
              <img src={cat.image} alt={cat.label} />
              <div className="category-label">
                <span>{cat.label}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="section container">
        <p className="section-subtitle">Handpicked for you</p>
        <h2 className="section-title">Featured Pieces</h2>
        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="product-grid">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
        <div className="section-cta">
          <Link to="/products?featured=true" className="btn btn-outline">View All Featured</Link>
        </div>
      </section>

      {/* Banner */}
      <section className="banner">
        <div className="banner-inner container">
          <div className="banner-text">
            <p className="banner-eyebrow">Sustainable Fashion</p>
            <h2 className="banner-title">Crafted to Last, <br/>Designed to Love</h2>
            <p className="banner-body">We partner with artisans who share our commitment to quality over quantity — pieces built to become wardrobe staples, not seasonal waste.</p>
            <Link to="/products" className="btn btn-accent">Discover More</Link>
          </div>
          <div className="banner-image">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600" alt="Sustainable fashion" />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section container">
        <p className="section-subtitle">Just In</p>
        <h2 className="section-title">New Arrivals</h2>
        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="product-grid">
            {newArrivals.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
        <div className="section-cta">
          <Link to="/products?isNew=true" className="btn btn-outline">View All New</Link>
        </div>
      </section>

      {/* Perks */}
      <section className="perks container">
        {[
          { icon: '✦', title: 'Free Shipping', desc: 'On all orders over $150' },
          { icon: '◈', title: 'Easy Returns', desc: '30-day hassle-free returns' },
          { icon: '⬡', title: 'Sustainably Sourced', desc: 'Ethical production always' },
          { icon: '◇', title: 'Secure Checkout', desc: 'Protected by Stripe' },
        ].map((p) => (
          <div key={p.title} className="perk">
            <span className="perk-icon">{p.icon}</span>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
