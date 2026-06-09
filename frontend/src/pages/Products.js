import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/product/ProductCard';
import './Products.css';

const CATEGORIES = ['women', 'men', 'kids', 'accessories', 'sale'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page')) || 1;
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ sort, page, limit: 12 });
      if (category) params.set('category', category);
      if (search) params.set('search', search);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      const { data } = await API.get(`/products?${params}`);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort, page, minPrice, maxPrice]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const update = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    if (key !== 'page') p.delete('page');
    setSearchParams(p);
  };

  const clearFilters = () => setSearchParams({});

  return (
    <div className="products-page page-wrapper">
      <div className="container">
        {/* Header */}
        <div className="products-header">
          <div>
            <h1 className="products-title">
              {search ? `Results for "${search}"` : category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Products'}
            </h1>
            <p className="products-count">{total} pieces</p>
          </div>
          <div className="products-controls">
            <button className="filter-toggle-btn" onClick={() => setFiltersOpen(!filtersOpen)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/>
              </svg>
              Filters
            </button>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => update('sort', e.target.value)}
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="products-layout">
          {/* Sidebar filters */}
          <aside className={`products-sidebar ${filtersOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
              <h3>Filters</h3>
              <button onClick={clearFilters} className="clear-filters-btn">Clear all</button>
            </div>

            <div className="filter-group">
              <h4 className="filter-title">Category</h4>
              <div className="filter-options">
                <label className="filter-option">
                  <input type="radio" name="category" checked={!category} onChange={() => update('category', '')} />
                  All
                </label>
                {CATEGORIES.map((c) => (
                  <label key={c} className="filter-option">
                    <input type="radio" name="category" checked={category === c} onChange={() => update('category', c)} />
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h4 className="filter-title">Price Range</h4>
              <div className="price-inputs">
                <input
                  type="number" placeholder="Min" className="price-input"
                  value={minPrice}
                  onChange={(e) => update('minPrice', e.target.value)}
                />
                <span>—</span>
                <input
                  type="number" placeholder="Max" className="price-input"
                  value={maxPrice}
                  onChange={(e) => update('maxPrice', e.target.value)}
                />
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="products-main">
            {loading ? (
              <div className="spinner" />
            ) : products.length === 0 ? (
              <div className="no-results">
                <p>No products found.</p>
                <button onClick={clearFilters} className="btn btn-outline" style={{ marginTop: 16 }}>Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="product-grid">
                  {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="pagination">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        className={`page-btn ${page === p ? 'active' : ''}`}
                        onClick={() => update('page', p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
