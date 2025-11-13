# 🚀 GITHUB & DEPLOYMENT QUICK GUIDE

Complete step-by-step guide to get your app on GitHub and deployed to production.

---

## PART 1: GITHUB SETUP (10 minutes)

### Step 1: Create GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up"
3. Enter email, password, username
4. Verify email
5. Done! ✅

### Step 2: Create a New Repository
1. Click "+" icon (top right)
2. Select "New repository"
3. **Repository name**: `QE123456_Assignment2_Ecommerce` (use your ID)
4. **Description**: "Clothing E-Commerce Platform - PRN232 Assignment 2"
5. Select **Public** (important for assignment!)
6. ✅ Click "Create repository"

### Step 3: Initialize Git Locally

Open Terminal/PowerShell in your workspace root (`f:\Assignment2_PRN232_DoTanVu`):

```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: E-commerce platform with auth, products, cart, orders"

# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/QE123456_Assignment2_Ecommerce.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 4: Verify on GitHub
1. Go to https://github.com/USERNAME/QE123456_Assignment2_Ecommerce
2. You should see all your files
3. ✅ Repository is live!

**Copy this URL** - You'll need it for submission.

---

## PART 2: DEPLOY BACKEND (Render) - 10 minutes

### Prerequisites
- GitHub repository created (Part 1)
- MongoDB Atlas account with connection string ready
- JWT_SECRET ready

### Step 1: Prepare .env for Production

In your `backend` folder, create a `.env` file with:

```
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here_change_this_to_something_random_in_production
NODE_ENV=production
```

⚠️ **IMPORTANT**: Replace with your actual MongoDB credentials!

### Step 2: Create Render Account
1. Go to https://render.com
2. Click "Get started"
3. Sign up with GitHub (easier!)
4. Authorize render.com to access GitHub

### Step 3: Deploy Backend to Render

1. **Create New Service**:
   - Click "New +" button
   - Select "Web Service"
   - Select your GitHub repository
   - Click "Connect"

2. **Configure Service**:
   - **Name**: `ecommerce-api`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free` (scroll down)

3. **Add Environment Variables**:
   - Click "Environment" (left sidebar)
   - Add these variables:
     ```
     MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.mongodb.net/ecommerce
     JWT_SECRET=your_production_secret_key
     NODE_ENV=production
     ```

4. **Deploy**:
   - Scroll down
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - You'll see "Your service is live" ✅

5. **Copy Backend URL**:
   - At the top of the page, you'll see your URL like: `https://ecommerce-api.onrender.com`
   - **Save this URL** - you need it for the frontend!

### Verify Backend Works
```bash
# In browser or terminal:
curl https://ecommerce-api.onrender.com/api/health

# Should return:
# {"message":"API is running"}
```

---

## PART 3: DEPLOY FRONTEND (Vercel) - 10 minutes

### Prerequisites
- Backend deployed (Part 2) - have the URL ready
- GitHub repository ready

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Select "Continue with GitHub"
4. Authorize Vercel

### Step 2: Deploy Frontend to Vercel

1. **Import Project**:
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

2. **Configure Project**:
   - **Project Name**: `ecommerce-frontend` (auto-filled)
   - **Framework**: Select `Vite`
   - **Root Directory**: `./frontend`

3. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add this variable:
     ```
     VITE_API_URL=https://ecommerce-api.onrender.com
     ```
     (Replace with your actual Render backend URL from Part 2)
   - Click "Add"

4. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes
   - You'll see "Congratulations! Your site is deployed" ✅

5. **Copy Frontend URL**:
   - At the top, you'll see something like: `https://ecommerce-frontend.vercel.app`
   - **Save this URL** - you need it for submission!

### Verify Frontend Works
1. Open the frontend URL in your browser
2. You should see the homepage
3. Try to register and test the app

---

## PART 4: FINAL VERIFICATION (5 minutes)

### Test the Live App

**Test 1: Register & Browse**
1. Go to your frontend URL
2. Click "Register"
3. Create an account with email/password
4. Should be able to browse products

**Test 2: Create Product**
1. Click "Manage Products"
2. Create a new product
3. Go home - product should appear

**Test 3: Shopping Flow**
1. Add product to cart
2. Proceed to checkout
3. Place order
4. Check order history

If all tests pass ✅, you're ready to submit!

---

## PART 5: SUBMISSION DOCUMENT (10 minutes)

### Create QE123456_Ass1.docx

1. **Open `ASSIGNMENT_SUBMISSION_TEMPLATE.md`**
2. **Fill in these sections**:

```
Student ID: QE123456
Submission Date: [Today's date]

GitHub Repository:
https://github.com/USERNAME/QE123456_Assignment2_Ecommerce

Frontend Deployed URL:
https://ecommerce-frontend.vercel.app

Backend API URL:
https://ecommerce-api.onrender.com

Features Implemented:
- [x] User Registration/Login
- [x] JWT Authentication
- [x] Product CRUD
- [x] Shopping Cart
- [x] Order Management
- [x] Pagination & Search
- [x] Responsive UI
- [x] 7 Pages Implemented
```

3. **Copy the template content** into a Word document
4. **Save as**: `QE123456_Ass1.docx` (replace QE123456 with your actual ID)
5. **Submit** to your instructor

---

## 📋 DEPLOYMENT CHECKLIST

Before final submission, verify:

### GitHub
- [ ] Repository is public
- [ ] All code is pushed
- [ ] README files are in place
- [ ] .env files are in .gitignore (secrets not exposed)

### Backend (Render)
- [ ] Service is deployed and shows "live"
- [ ] Health check works: `/api/health`
- [ ] Environment variables are set correctly
- [ ] MongoDB connection works
- [ ] API endpoint returns data

### Frontend (Vercel)
- [ ] App is deployed and loads
- [ ] Can navigate pages without errors
- [ ] API connection works (no CORS errors)
- [ ] Environment variable is set correctly
- [ ] All features work (register, login, shop, order)

### Submission
- [ ] GitHub URL is correct and public
- [ ] Frontend URL works
- [ ] Backend URL works
- [ ] Document is filled with actual links
- [ ] Document is named correctly: `QE123456_Ass1.docx`
- [ ] Ready to submit! ✅

---

## 🆘 TROUBLESHOOTING

### "Build failed on Render"
**Solution**:
1. Check backend/.env is NOT committed to git (should be in .gitignore)
2. Check all environment variables are set on Render
3. Check MongoDB connection string is correct
4. Restart deployment

### "Frontend shows API connection error"
**Solution**:
1. Check VITE_API_URL is set correctly on Vercel
2. Verify it matches your Render backend URL
3. Redeploy frontend

### "Can't register or login"
**Solution**:
1. Check MongoDB connection is working
2. Try in incognito window (clear cache)
3. Check browser console for errors
4. Check backend logs on Render

### "Products not showing"
**Solution**:
1. Check API connection works
2. Try creating a product first
3. Refresh page (hard refresh: Ctrl+Shift+R)
4. Check backend is running

### "Deployed app looks different from local"
**Solution**:
1. Clear browser cache completely
2. Hard refresh (Ctrl+Shift+R)
3. Check environment variables are set
4. Redeploy frontend

---

## 🔄 REDEPLOYMENT (if you make changes)

### Update Backend
1. Make code changes locally
2. Test locally: `npm run dev` (in backend folder)
3. Push to GitHub: `git push`
4. Render auto-redeploys (watch the logs)

### Update Frontend
1. Make code changes locally
2. Test locally: `npm run dev` (in frontend folder)
3. Push to GitHub: `git push`
4. Vercel auto-redeploys (watch the dashboard)

---

## ✅ SUMMARY

**You now have:**
- ✅ GitHub public repository with all code
- ✅ Backend API live on Render
- ✅ Frontend app live on Vercel
- ✅ Database on MongoDB Atlas
- ✅ All URLs ready for submission

**Next step**: Fill submission document and submit!

---

## 📝 YOUR FINAL LINKS

Save these for submission:

**GitHub**: https://github.com/USERNAME/QE123456_Assignment2_Ecommerce

**Frontend**: https://ecommerce-frontend.vercel.app

**Backend API**: https://ecommerce-api.onrender.com

**Submission Document**: QE123456_Ass1.docx

---

**Time to Deploy**: ~35-40 minutes total  
**Status**: Production Ready ✅

You're done! Submit and celebrate! 🎉
