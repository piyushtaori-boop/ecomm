import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductDetail.css';

const Stars = ({ rating, interactive = false, onChange }) => (
  <div className="stars">
    {[1,2,3,4,5].map((i) => (
      <span
        key={i}
        className={`star ${i <= Math.round(rating) ? '' : 'star-empty'}`}
        onClick={interactive && onChange ? () => onChange(i) : undefined}
        style={interactive ? { cursor: 'pointer', fontSize: '20px' } : {}}
      >★</span>
    ))}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
        const colors = [...new Set(data.variants.map(v => v.color))];
        if (colors[0]) setSelectedColor(colors[0]);
      } catch {
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  if (loading) return <div className="spinner" style={{ paddingTop: 120 }} />;
  if (!product) return null;

  const colors = [...new Set(product.variants.map(v => v.color))];
  const sizesForColor = product.variants.filter(v => v.color === selectedColor).map(v => v.size);
  const selectedVariant = product.variants.find(v => v.color === selectedColor && v.size === selectedSize);
  const inStock = selectedVariant ? selectedVariant.stock > 0 : false;

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error('Please select a size'); return; }
    if (!inStock) { toast.error('Out of stock'); return; }
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSubmittingReview(true);
    try {
      await API.post(`/products/${id}/reviews`, { rating: reviewRating, comment: reviewComment });
      toast.success('Review submitted!');
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
      setReviewComment('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const discount = product.comparePrice > product.price
    ? Math.round((1 - product.price / product.comparePrice) * 100) : 0;

  return (
    <div className="product-detail page-wrapper">
      <div className="container">
        <div className="product-detail-grid">
          {/* Images */}
          <div className="product-images">
            <div className="image-thumbs">
              {product.images.map((img, i) => (
                <button key={i} className={`thumb ${selectedImage === i ? 'active' : ''}`} onClick={() => setSelectedImage(i)}>
                  <img src={img.url} alt={img.alt} />
                </button>
              ))}
            </div>
            <div className="image-main">
              <img src={product.images[selectedImage]?.url} alt={product.images[selectedImage]?.alt || product.name} />
              <div className="image-badges">
                {product.isNew && <span className="badge badge-new">New</span>}
                {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="product-info">
            <p className="detail-brand">{product.brand}</p>
            <h1 className="detail-name">{product.name}</h1>

            {product.numReviews > 0 && (
              <div className="detail-rating">
                <Stars rating={product.rating} />
                <span className="detail-review-count">{product.numReviews} reviews</span>
              </div>
            )}

            <div className="detail-price">
              <span className="detail-price-current">${product.price}</span>
              {product.comparePrice > product.price && (
                <span className="detail-price-compare">${product.comparePrice}</span>
              )}
              {discount > 0 && <span className="detail-price-save">Save {discount}%</span>}
            </div>

            <div className="divider" />

            {/* Color selection */}
            <div className="option-group">
              <p className="option-label">Color: <strong>{selectedColor}</strong></p>
              <div className="color-options">
                {colors.map((c) => {
                  const v = product.variants.find(vv => vv.color === c);
                  return (
                    <button
                      key={c}
                      className={`color-swatch ${selectedColor === c ? 'active' : ''}`}
                      style={{ background: v?.colorHex || '#ccc' }}
                      onClick={() => { setSelectedColor(c); setSelectedSize(''); }}
                      title={c}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size selection */}
            <div className="option-group">
              <p className="option-label">Size</p>
              <div className="size-options">
                {sizesForColor.map((s) => {
                  const v = product.variants.find(vv => vv.color === selectedColor && vv.size === s);
                  return (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? 'active' : ''} ${!v || v.stock === 0 ? 'out-of-stock' : ''}`}
                      onClick={() => v && v.stock > 0 && setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="option-group">
              <p className="option-label">Quantity</p>
              <div className="quantity-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="detail-ctas">
              <button className="btn btn-primary btn-add-cart" onClick={handleAddToCart} disabled={!inStock && !!selectedSize}>
                {!selectedSize ? 'Select a Size' : inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            <div className="divider" />

            {/* Details */}
            <div className="detail-meta">
              {product.material && <div className="meta-row"><span>Material</span><strong>{product.material}</strong></div>}
              {product.careInstructions && <div className="meta-row"><span>Care</span><strong>{product.careInstructions}</strong></div>}
              <div className="meta-row"><span>Category</span><strong style={{ textTransform: 'capitalize' }}>{product.category}</strong></div>
            </div>

            <p className="detail-description">{product.description}</p>
          </div>
        </div>

        {/* Reviews */}
        <section className="reviews-section">
          <h2 className="reviews-title">Customer Reviews</h2>

          {product.reviews.length === 0 ? (
            <p className="no-reviews">No reviews yet. Be the first to share your thoughts.</p>
          ) : (
            <div className="reviews-list">
              {product.reviews.map((r, i) => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <span className="review-author">{r.name}</span>
                    <Stars rating={r.rating} />
                    <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="review-comment">{r.comment}</p>
                </div>
              ))}
            </div>
          )}

          {user && (
            <form className="review-form" onSubmit={handleReviewSubmit}>
              <h3>Write a Review</h3>
              <div className="form-group">
                <label className="form-label">Rating</label>
                <Stars rating={reviewRating} interactive onChange={setReviewRating} />
              </div>
              <div className="form-group">
                <label className="form-label">Your Review</label>
                <textarea
                  className="form-input"
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share what you think about this piece..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={submittingReview}>
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
