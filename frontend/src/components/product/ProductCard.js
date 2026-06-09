import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const Stars = ({ rating }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} className={`star ${i <= Math.round(rating) ? '' : 'star-empty'}`}>★</span>
    ))}
  </div>
);

const ProductCard = ({ product }) => {
  const discount = product.comparePrice > product.price
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : 0;

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-card-image-wrap">
        <img
          src={product.images[0]?.url || 'https://via.placeholder.com/400x500?text=No+Image'}
          alt={product.images[0]?.alt || product.name}
          className="product-card-image"
          loading="lazy"
        />
        <div className="product-card-badges">
          {product.isNew && <span className="badge badge-new">New</span>}
          {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
        </div>
        <div className="product-card-hover">
          <span>Quick View</span>
        </div>
      </div>

      <div className="product-card-info">
        <p className="product-card-brand">{product.brand || product.category}</p>
        <h3 className="product-card-name">{product.name}</h3>
        {product.numReviews > 0 && (
          <div className="product-card-rating">
            <Stars rating={product.rating} />
            <span className="review-count">({product.numReviews})</span>
          </div>
        )}
        <div className="product-card-price">
          <span className="price-current">${product.price}</span>
          {product.comparePrice > product.price && (
            <span className="price-compare">${product.comparePrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
