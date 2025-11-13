# E-Commerce Platform - Full Stack Application

A complete clothing e-commerce website with user authentication, product management, shopping cart, and order placement functionality.

## Project Structure

```
Assignment2_PRN232_DoTanVu/
├── backend/          # Node.js + Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── README.md
│
└── frontend/         # React + Vite App
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── README.md
```

## Tech Stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas (Cloud)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

## Features

### Authentication ✅
- User registration with email and password
- JWT-based login
- Protected routes for authenticated users
- Logout functionality

### Products ✅
- Browse all products with search and pagination
- View product details
- Create, update, and delete products (authenticated users)
- Product pagination (12 items per page)

### Cart ✅
- Add products to cart
- Update quantities
- Remove items
- Calculate total price
- Local storage persistence

### Orders ✅
- Place orders from cart
- View order history
- Order status tracking (pending, paid, shipped, delivered, cancelled)
- Order persistence in database

### UI Features ✅
- Responsive navigation menu
- Login/Register forms
- Product listing page with search
- Product detail pages
- Cart page
- Checkout page (simulated payment)
- Order history page
- Product management dashboard

## Getting Started

### Backend Setup

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   JWT_SECRET=your_secret_key_change_in_production
   PORT=5000
   NODE_ENV=development
   ```

4. **Start server:**
   ```bash
   npm run dev
   ```
   API will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start dev server:**
   ```bash
   npm run dev
   ```
   App will open on `http://localhost:3000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products?search=&page=1&limit=12` - Get products (paginated)
- `GET /api/products/:id` - Get product detail
- `POST /api/products` - Create product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)

### Orders
- `POST /api/orders` - Create order (auth required)
- `GET /api/orders` - Get user's orders (auth required)
- `GET /api/orders/:id` - Get order detail (auth required)
- `PUT /api/orders/:id` - Update order status (auth required)

## Database Schema

### User
- `_id` - ObjectId
- `name` - String
- `email` - String (unique)
- `password` - String (hashed)
- `role` - String (user/admin)
- `createdAt`, `updatedAt` - Timestamps

### Product
- `_id` - ObjectId
- `name` - String
- `description` - String
- `price` - Number
- `image` - String (URL)
- `createdBy` - ObjectId (User reference)
- `stock` - Number
- `createdAt`, `updatedAt` - Timestamps

### Order
- `_id` - ObjectId
- `userId` - ObjectId (User reference)
- `items` - Array of {productId, productName, price, quantity}
- `totalAmount` - Number
- `status` - String (pending/paid/shipped/delivered/cancelled)
- `paymentMethod` - String
- `createdAt`, `updatedAt` - Timestamps

## Deployment

### Backend Deployment (Render or Railway)

1. Push code to GitHub (public repo)
2. Connect GitHub repo to Render/Railway
3. Add environment variables
4. Deploy

### Frontend Deployment (Vercel or Netlify)

1. Build frontend:
   ```bash
   npm run build
   ```
2. Deploy `dist` folder to Vercel/Netlify
3. Update API base URL to point to deployed backend

## Testing

Test accounts can be created through the register page.

### Sample Flow:
1. Register: john@example.com / password123
2. Create products
3. Browse products
4. Add to cart
5. Checkout
6. View orders

## Optional Enhancements (For Bonus Marks)

- [ ] Image upload with Cloudinary
- [ ] Advanced filtering and sorting
- [ ] Payment gateway integration (Stripe/PayOS)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] User profile management
- [ ] Review/rating system
- [ ] Wishlist functionality

## Notes

- All passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- Cart data is stored in localStorage
- Product creation is limited to authenticated users
- Search is case-insensitive and searches by name and description

## License

MIT
