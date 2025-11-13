# Local Development Quick Start

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)

## Step 1: MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster (M0 free tier)
4. Go to Security > Database Access → Create user (save username/password)
5. Go to Network Access → Allow access from anywhere (0.0.0.0/0)
6. Go to Clusters → Connect → Copy connection string
7. Replace `<username>` and `<password>` with your credentials

Your connection string should look like:
```
mongodb+srv://username:password@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
```

## Step 2: Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/ecommerce
JWT_SECRET=dev_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

Start the server:
```bash
npm run dev
```

Test the API:
```bash
curl http://localhost:5000/api/health
# Should return: {"message":"API is running"}
```

## Step 3: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser

## Step 4: Test the Full Flow

1. **Register**: Go to http://localhost:3000/register
   - Email: test@example.com
   - Password: Test123!

2. **Login**: Go to http://localhost:3000/login
   - Use the credentials from step 1

3. **Create Product**: Go to /products/manage
   - Name: T-Shirt
   - Price: 29.99
   - Description: Comfortable cotton t-shirt
   - Image: Leave blank or add a URL

4. **Browse**: Go to home page, search products

5. **Shop**: Add to cart, proceed to checkout, place order

6. **View Orders**: Go to /orders

## Troubleshooting

### Cannot connect to MongoDB
- Check connection string in `.env`
- Verify IP address is whitelisted in MongoDB Atlas
- Check username/password are correct

### Port already in use
- Change PORT in `.env` or kill existing process:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill -9
  ```

### CORS errors
- Make sure backend is running on port 5000
- Frontend proxy is configured in `vite.config.js`

### Token/Auth issues
- Clear localStorage and cookies
- Check JWT_SECRET is set
- Verify token is being sent in Authorization header
