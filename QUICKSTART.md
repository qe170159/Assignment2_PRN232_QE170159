# 🚀 Quick Start Guide

Get the application running in 10 minutes!

## Prerequisites
- Node.js v14+
- MongoDB Atlas account (free tier)
- Git

## Step 1: Get MongoDB Connection String (5 min)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create a cluster (M0 - Free)
4. Create database user (Security > Database Access)
5. Get connection string from Connect button
   ```
   mongodb+srv://username:password@cluster0.xxx.mongodb.net/ecommerce
   ```

## Step 2: Backend Setup (3 min)

```bash
cd backend
npm install

# Create .env file
# Copy this and save as .env:
MONGODB_URI=mongodb+srv://username:password@cluster0.xxx.mongodb.net/ecommerce
JWT_SECRET=dev_secret_key_12345
PORT=5000
NODE_ENV=development

# Start backend
npm run dev
```

✅ Backend running on http://localhost:5000

## Step 3: Frontend Setup (2 min)

In a new terminal:
```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running on http://localhost:3000

## Step 4: Test the App (Immediately!)

1. Open http://localhost:3000
2. Click "Register"
   - Email: test@example.com
   - Password: test123
3. Click "Manage Products"
4. Create a product:
   - Name: Test T-Shirt
   - Price: 29.99
   - Description: A great test product
5. Go home, click product, add to cart
6. Go to cart, checkout, place order
7. View orders

## That's it! 🎉

Your full e-commerce app is running locally!

---

## Next Steps: Deploy to Cloud (Free)

### Deploy Backend (5 minutes)

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to https://render.com
3. Connect GitHub → Deploy
4. Add `.env` variables
5. Done! Your API is live

### Deploy Frontend (5 minutes)

1. Go to https://vercel.com
2. Import GitHub repo
3. Set `VITE_API_URL` to your Render backend URL
4. Done! Your app is live

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find module" | Run `npm install` |
| "Port already in use" | Change PORT in .env or kill process |
| "MongoDB connection failed" | Check connection string and IP whitelist |
| "CORS errors" | Verify backend is running on port 5000 |
| "Page blank" | Check browser console (F12) for errors |

## Key Files to Know

- **Backend API**: `backend/server.js`
- **Frontend App**: `frontend/src/App.jsx`
- **Database Models**: `backend/models/`
- **API Controllers**: `backend/controllers/`
- **Frontend Pages**: `frontend/src/pages/`

## Features Checklist

- ✅ User Registration/Login
- ✅ Product CRUD
- ✅ Shopping Cart
- ✅ Order Placement
- ✅ Search & Pagination
- ✅ Responsive UI
- ✅ Protected Routes

## Need Help?

1. Check `README.md` for full documentation
2. See `LOCAL_SETUP.md` for detailed setup
3. See `API_TESTING.md` to test API endpoints
4. Check `DEPLOYMENT.md` to deploy to production

---

## Production URLs (After Deployment)

- Backend API: https://your-api.onrender.com
- Frontend App: https://your-app.vercel.app

**Update frontend `.env` before deploying:**
```
VITE_API_URL=https://your-api.onrender.com
```

---

Happy coding! 🚀
