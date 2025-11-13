# E-Commerce Frontend

React Vite application for a clothing e-commerce platform with authentication, product browsing, cart, and order management.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will run on `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Pages & Features

- **Home** (`/`) - Browse all products with search and pagination
- **Product Detail** (`/product/:id`) - View product details and add to cart
- **Login** (`/login`) - Authenticate with email/password
- **Register** (`/register`) - Create a new account
- **Cart** (`/cart`) - View and manage cart items
- **Checkout** (`/checkout`) - Review and place order
- **Orders** (`/orders`) - View order history (logged-in users only)
- **Manage Products** (`/products/manage`) - Create, update, and delete products (logged-in users only)

## Environment

The app connects to the backend API at `/api` (proxied to `http://localhost:5000` in dev).

## Deployment

Deploy to Vercel, Netlify, or any static hosting:

```bash
npm run build
# Deploy the dist/ folder
```
