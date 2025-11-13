# Deployment Guide

## Backend Deployment to Render

### Step 1: Prepare Repository

1. Push backend code to GitHub
   ```bash
   git init
   git add .
   git commit -m "Initial e-commerce API"
   git push origin main
   ```

### Step 2: Deploy on Render

1. Go to https://render.com
2. Sign up with GitHub
3. Create New → Web Service
4. Connect your GitHub repo
5. Configure:
   - **Name**: ecommerce-api
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

6. Add Environment Variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/ecommerce
   JWT_SECRET=your_production_secret_key_change_this
   NODE_ENV=production
   PORT=10000
   ```

7. Deploy

Your API will be at: `https://ecommerce-api.onrender.com`

## Frontend Deployment to Vercel

### Step 1: Prepare Build

```bash
cd frontend
npm run build
```

### Step 2: Deploy on Vercel

**Option A: Using CLI**
```bash
npm install -g vercel
vercel
```

**Option B: Using GitHub**
1. Push frontend code to GitHub
2. Go to https://vercel.com
3. Import GitHub repository
4. Framework: Vite
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Add Environment Variable:
   ```
   VITE_API_URL=https://ecommerce-api.onrender.com
   ```

Your frontend will be at: `https://ecommerce-frontend.vercel.app`

### Step 3: Update API URL

Update frontend API client to use production URL in production build:

**frontend/src/api/api.js:**
```javascript
const API_BASE_URL = process.env.VITE_API_URL || '/api';
```

## Frontend Deployment to Netlify

1. Build frontend:
   ```bash
   npm run build
   ```

2. Go to https://netlify.com
3. Drag and drop the `dist` folder
4. Or connect GitHub for auto-deploy

## Database: MongoDB Atlas

1. Create free cluster at https://mongodb.com/cloud/atlas
2. Create database user
3. Whitelist your Render/production IP
4. Get connection string

## Environment Variables for Production

**Backend (.env):**
```
MONGODB_URI=mongodb+srv://prod_user:prod_pass@prod-cluster.mongodb.net/ecommerce
JWT_SECRET=generate_a_long_random_secret_key_here
NODE_ENV=production
PORT=10000 (Render assigns this automatically)
```

**Frontend (Vercel environment):**
```
VITE_API_URL=https://your-backend-api.onrender.com
```

## Monitoring & Logs

### Render
- Dashboard → Services → Select Service → Logs

### Vercel
- Dashboard → Select Project → Deployments → Logs

### MongoDB Atlas
- Cluster → Logs

## Testing Deployment

1. Register: https://your-frontend.vercel.app/register
2. Login
3. Create a product
4. Add to cart and checkout
5. View orders

## Troubleshooting

### CORS errors after deployment
- Update backend to allow your frontend domain:
  ```javascript
  app.use(cors({
    origin: 'https://your-frontend.vercel.app'
  }));
  ```

### Database connection fails
- Check connection string in MongoDB Atlas
- Verify IP whitelist includes Render's IP (or use 0.0.0.0/0 for testing)

### Frontend can't reach API
- Check `VITE_API_URL` environment variable
- Verify backend is running and accessible
- Check browser console for CORS errors

## Performance Tips

1. **Image Optimization**: Use Cloudinary for image delivery
2. **Caching**: Add Redis for session management
3. **CDN**: Vercel automatically provides CDN
4. **Database**: MongoDB Atlas auto-scales on free tier

## Cost Breakdown

- **Render**: Free for basic backend
- **Vercel**: Free for frontend
- **MongoDB Atlas**: Free tier (512 MB storage)
- **Total**: $0 (free tier)

## Next Steps for Production

1. Add domain name (Namecheap, GoDaddy, etc.)
2. Enable HTTPS (automatic on Render/Vercel)
3. Set up monitoring and alerts
4. Add payment gateway (Stripe/PayOS)
5. Implement email notifications
6. Add analytics
