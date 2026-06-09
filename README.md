# Lumière — Fashion & Apparel Ecommerce

A full-stack ecommerce application built with **React**, **Node.js**, **Express**, and **MongoDB**.

![Lumière](https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&h=400&fit=crop)

---

## ✨ Features

### Storefront
- 🏠 **Homepage** — Hero banner, category grid, featured products, new arrivals
- 🛍️ **Product Listing** — Filter by category, price range, search; sort by price/rating/newest; pagination
- 👔 **Product Detail** — Image gallery, color & size selector, stock check, add to cart, customer reviews
- 🛒 **Cart** — Persistent cart (localStorage), quantity controls, free shipping threshold
- 💳 **Checkout** — Multi-step (shipping → review → place order), demo payment
- 📦 **Orders** — Order history, order detail with status tracking

### Accounts
- 🔐 **Auth** — Register, login, JWT-based sessions
- 👤 **Profile** — Update name & password

### Admin Dashboard
- 📊 **Stats** — Revenue, orders, products, users at a glance
- 🏷️ **Products** — List all products, delete
- 📋 **Orders** — View all orders, update status (pending → processing → shipped → delivered)

---

## 🗂️ Project Structure

```
lumiere-fashion-store/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js            # JWT protect + admin + generateToken
│   │   └── error.js           # Global error handler
│   ├── models/
│   │   ├── User.js            # User schema (bcrypt, wishlist, addresses)
│   │   ├── Product.js         # Product schema (variants, reviews, slugs)
│   │   └── Order.js           # Order schema (items, shipping, payment)
│   ├── routes/
│   │   ├── auth.js            # /api/auth/*
│   │   ├── products.js        # /api/products/*
│   │   ├── orders.js          # /api/orders/*
│   │   ├── payment.js         # /api/payment/create-intent
│   │   └── admin.js           # /api/admin/*
│   ├── seed.js                # Database seeder (8 products, 3 users)
│   ├── server.js              # Express app entry point
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Navbar.js  # Sticky nav, search, mobile menu, user dropdown
│   │   │       └── Footer.js
│   │   │   └── product/
│   │   │       └── ProductCard.js  # Card with hover, badges, rating
│   │   ├── context/
│   │   │   ├── AuthContext.js # Login, register, logout state
│   │   │   └── CartContext.js # Cart CRUD + price calculations
│   │   ├── pages/
│   │   │   ├── Home.js        # Hero + categories + featured + banner
│   │   │   ├── Products.js    # Listing with sidebar filters
│   │   │   ├── ProductDetail.js # Gallery, variants, reviews
│   │   │   ├── Cart.js        # Cart items + order summary
│   │   │   ├── Checkout.js    # Multi-step checkout
│   │   │   ├── Auth.js        # Login + Register
│   │   │   ├── Orders.js      # Order list + order detail
│   │   │   ├── Profile.js     # Edit profile & password
│   │   │   └── Admin.js       # Dashboard, products, orders management
│   │   ├── utils/
│   │   │   └── api.js         # Axios instance with auth interceptors
│   │   ├── App.js             # Routes + providers
│   │   ├── index.js
│   │   └── index.css          # Design tokens + global styles
│   ├── .env.example
│   └── package.json
│
├── package.json               # Root scripts (run both servers together)
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/lumiere-fashion-store.git
cd lumiere-fashion-store
npm run install:all
```

### 2. Configure Environment

**Backend** — copy and edit `backend/.env`:
```bash
cp backend/.env.example backend/.env
```

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fashion-store
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Frontend** — copy and edit `frontend/.env`:
```bash
cp frontend/.env.example frontend/.env
```

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
```

### 3. Seed the Database

```bash
npm run seed
```

This creates:
- **Admin:** `admin@fashionstore.com` / `admin123`
- **User:** `jane@example.com` / `password123`
- **8 fashion products** across all categories

### 4. Run the App

```bash
# Run both backend and frontend together
npm run dev
```

Or separately:
```bash
npm run dev:backend   # http://localhost:5000
npm run dev:frontend  # http://localhost:3000
```

---

## 🌐 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/me` | User | Get current user |
| PUT | `/api/auth/profile` | User | Update profile |
| GET | `/api/products` | — | List products (filter, sort, paginate) |
| GET | `/api/products/:id` | — | Get product detail |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/products/:id/reviews` | User | Add review |
| POST | `/api/orders` | User | Place order |
| GET | `/api/orders/my` | User | My orders |
| GET | `/api/orders/:id` | User | Order detail |
| PUT | `/api/orders/:id/pay` | User | Mark as paid |
| GET | `/api/orders` | Admin | All orders |
| PUT | `/api/orders/:id/status` | Admin | Update order status |
| GET | `/api/admin/stats` | Admin | Dashboard stats |
| GET | `/api/admin/users` | Admin | All users |
| POST | `/api/payment/create-intent` | User | Stripe payment intent |

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Display font | Cormorant Garamond (serif) |
| Body font | Inter (sans-serif) |
| Ink (primary) | `#1a1a1a` |
| Cream (background) | `#faf8f5` |
| Accent (gold) | `#c9a96e` |
| Border | `#e8e4df` |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Context API |
| Styling | Plain CSS with CSS custom properties |
| HTTP Client | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Payments | Stripe (demo mode) |
| Notifications | react-hot-toast |

---

## 📦 Deployment

### Backend (Railway / Render / Fly.io)
Set environment variables and deploy. Ensure `MONGO_URI` points to your Atlas cluster and `NODE_ENV=production`.

### Frontend (Vercel / Netlify)
```bash
npm run build --prefix frontend
```
Set `REACT_APP_API_URL` to your deployed backend URL.

---

## 📝 License

MIT
