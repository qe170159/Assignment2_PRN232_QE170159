# 🚀 COMPLETE DEPLOYMENT & GITHUB GUIDE

**Your complete guide to go from code to deployed + submitted in under 1 hour**

---

## 🎯 THE MISSION

Get your app:
1. ✅ On GitHub (public)
2. ✅ Backend deployed (Render)
3. ✅ Frontend deployed (Vercel)
4. ✅ Fully tested
5. ✅ Submitted

**Time needed**: 45-60 minutes  
**Difficulty**: ⭐⭐ Easy

---

## 🗺️ TWO PATHS

### Path A: "I want the FASTEST way" ⚡
→ Follow: **`DEPLOY_IN_30_MINUTES.md`**
- Simple checklist format
- Straight to the point
- ~30 minutes total

### Path B: "I want DETAILED instructions" 📖
→ Follow: **`GITHUB_AND_DEPLOYMENT.md`**
- Step-by-step explanations
- Troubleshooting included
- ~45 minutes total

---

## ⚡ SUPER QUICK VERSION (TL;DR)

### 1️⃣ GITHUB (5 min)
```bash
cd f:\Assignment2_PRN232_DoTanVu
git init
git add .
git commit -m "Initial: E-commerce platform"
git branch -M main
git remote add origin https://github.com/YOU/QE123456_Assignment2_Ecommerce.git
git push -u origin main
```
✅ GitHub done!

### 2️⃣ BACKEND TO RENDER (8 min)
1. Create Render account at https://render.com
2. "New Web Service" → Select GitHub repo
3. Name: `ecommerce-api`
4. Build: `npm install`
5. Start: `npm start`
6. Add env vars: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`
7. Deploy
8. Wait 2-3 min
9. Copy URL: `https://ecommerce-api.onrender.com`
✅ Backend live!

### 3️⃣ FRONTEND TO VERCEL (8 min)
1. Create Vercel account at https://vercel.com
2. "New Project" → Select GitHub repo
3. Root: `./frontend`
4. Framework: `Vite`
5. Add env var: `VITE_API_URL=https://ecommerce-api.onrender.com`
6. Deploy
7. Wait 2-3 min
8. Copy URL: `https://ecommerce-frontend.vercel.app`
✅ Frontend live!

### 4️⃣ TEST (5 min)
- Register & browse
- Create product
- Add to cart
- Checkout & place order
- View order history
✅ App works!

### 5️⃣ SUBMIT (5 min)
- Fill `ASSIGNMENT_SUBMISSION_TEMPLATE.md`
- Add GitHub link
- Add frontend URL
- Add backend URL
- Save as `QE123456_Ass1.docx`
- Submit!
✅ Done! 🎉

**Total: ~30 minutes**

---

## 📋 STEP-BY-STEP DETAILED GUIDE

### PHASE 1: GITHUB SETUP

#### What You Need
- GitHub account (free at https://github.com)
- Your code (already in VS Code)
- 5 minutes

#### What You'll Get
- Public repository
- All code on GitHub
- URL to share

#### Instructions

**Step 1: Create Repository**
```
1. Go to github.com
2. Click + icon → New repository
3. Name: QE123456_Assignment2_Ecommerce (use your ID)
4. Description: Clothing E-Commerce Platform - PRN232 Assignment 2
5. Select PUBLIC
6. Click Create repository
```

**Step 2: Push Code**
```
1. Open PowerShell/Terminal
2. Navigate to: f:\Assignment2_PRN232_DoTanVu
3. Run these commands:

git init
git add .
git commit -m "Initial commit: E-commerce platform with JWT auth, products, cart, orders"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/QE123456_Assignment2_Ecommerce.git
git push -u origin main
```

**Step 3: Verify**
```
1. Go to https://github.com/YOUR_USERNAME/QE123456_Assignment2_Ecommerce
2. You should see all your files
3. Check both /backend and /frontend folders are there
```

**Step 4: Save Your GitHub URL**
```
https://github.com/YOUR_USERNAME/QE123456_Assignment2_Ecommerce
← Save this! You need it for submission
```

---

### PHASE 2: BACKEND DEPLOYMENT (Render)

#### What You Need
- GitHub repository (from Phase 1)
- MongoDB Atlas connection string ready
- JWT secret key
- 8 minutes

#### What You'll Get
- Live API
- Auto-scaling (free tier)
- Production database

#### Detailed Steps

**Step 1: Prepare Environment Variables**
```
Before deploying, know these values:
- MONGODB_URI: mongodb+srv://user:pass@cluster.mongodb.net/ecommerce
- JWT_SECRET: any_random_string_you_make_up
- NODE_ENV: production
```

**Step 2: Create Render Account**
```
1. Go to https://render.com
2. Click "Get started"
3. Select "Sign up with GitHub"
4. Authorize render.com
5. Click "New +" 
6. Select "Web Service"
```

**Step 3: Connect GitHub**
```
1. Click "Connect GitHub"
2. Search for your repository
3. Click "Connect"
```

**Step 4: Configure Service**
```
Fill in:
- Name: ecommerce-api
- Runtime: Node
- Build Command: npm install
- Start Command: npm start
- Instance Type: Free (scroll down)
```

**Step 5: Add Environment Variables**
```
Click "Advanced" or "Environment"
Add these three variables:

Key: MONGODB_URI
Value: mongodb+srv://your_username:your_password@cluster0.mongodb.net/ecommerce

Key: JWT_SECRET
Value: your_random_secret_key_here

Key: NODE_ENV
Value: production
```

**Step 6: Deploy**
```
1. Scroll to bottom
2. Click "Create Web Service"
3. Wait 2-3 minutes for deployment
4. Watch the logs
5. When you see "Your service is live", it's ready!
```

**Step 7: Get Your Backend URL**
```
At the top of the page, copy your URL like:
https://ecommerce-api.onrender.com

Save this! You need it for frontend deployment.
```

**Step 8: Verify Backend**
```
1. Open browser
2. Go to: https://ecommerce-api.onrender.com/api/health
3. Should return: {"message":"API is running"}
4. ✅ Backend is working!
```

---

### PHASE 3: FRONTEND DEPLOYMENT (Vercel)

#### What You Need
- GitHub repository (from Phase 1)
- Backend URL (from Phase 2)
- 8 minutes

#### What You'll Get
- Live website
- Auto-deploy on code changes
- CDN included

#### Detailed Steps

**Step 1: Create Vercel Account**
```
1. Go to https://vercel.com
2. Click "Sign Up"
3. Select "Continue with GitHub"
4. Authorize Vercel
```

**Step 2: Import Project**
```
1. Click "New Project"
2. Click "Import GitHub Repository"
3. Find your repository
4. Click "Import"
```

**Step 3: Configure Project**
```
Project Name: ecommerce-frontend (auto-filled)

Framework Preset: Vite (select from dropdown)

Root Directory: ./frontend

Build & Output Settings:
- Build Command: npm run build
- Output Directory: dist (default is fine)
```

**Step 4: Add Environment Variable**
```
Click "Environment Variables"

Add ONE variable:

Name: VITE_API_URL
Value: https://ecommerce-api.onrender.com (your backend URL from Phase 2!)

Click "Add"
```

**Step 5: Deploy**
```
1. Click "Deploy"
2. Wait 2-3 minutes
3. When you see "Congratulations! Your site is deployed", it's ready!
4. Click the URL to open your live site
```

**Step 6: Get Your Frontend URL**
```
Copy the URL at the top, like:
https://ecommerce-frontend.vercel.app

Save this! You need it for submission.
```

**Step 7: Verify Frontend**
```
1. Open: https://ecommerce-frontend.vercel.app
2. Should see the homepage with products
3. Check browser console for any errors (F12)
4. ✅ Frontend is working!
```

---

### PHASE 4: COMPLETE TESTING

#### Test Checklist

**Test 1: User Registration**
```
1. Go to frontend URL
2. Click "Register"
3. Email: test@example.com
4. Password: Test123!
5. Name: Test User
6. Click Register
7. ✅ Should redirect to home, logged in
```

**Test 2: Browse Products**
```
1. On home page
2. Should see products from backend
3. Search should work
4. Pagination should work
5. ✅ Products loading correctly
```

**Test 3: Product Details**
```
1. Click on any product
2. See full details
3. Can add to cart
4. ✅ Product page works
```

**Test 4: Shopping Cart**
```
1. Add 2-3 products to cart
2. Go to Cart page
3. Can update quantities
4. Can remove items
5. Total calculates correctly
6. ✅ Cart works
```

**Test 5: Checkout**
```
1. Proceed to checkout
2. Review items and total
3. Click "Place Order"
4. See success message
5. ✅ Order placed
```

**Test 6: Order History**
```
1. Click "Orders"
2. See the order you just placed
3. Order details correct
4. Status shows "pending"
5. ✅ Order history works
```

**Test 7: Product Management**
```
1. Click "Manage Products"
2. Create new product
3. Fill all fields
4. Click Create
5. Go home - product appears
6. ✅ Product management works
```

**If all tests pass** ✅ → Ready for submission!

---

### PHASE 5: SUBMISSION

#### Create Your Submission Document

**Step 1: Open Template**
```
Open file: ASSIGNMENT_SUBMISSION_TEMPLATE.md
```

**Step 2: Copy Content**
```
Select all text and copy
```

**Step 3: Create Word Document**
```
1. Open Microsoft Word (or Google Docs)
2. Create new document
3. Paste the template content
4. Save as: QE123456_Ass1.docx (use YOUR ID!)
```

**Step 4: Fill in Your Information**
```
Replace these with YOUR actual values:

Student ID: [Your actual ID]
Submission Date: [Today's date]

GitHub Repository:
https://github.com/YOUR_USERNAME/QE123456_Assignment2_Ecommerce

Frontend Deployed URL:
https://ecommerce-frontend.vercel.app

Backend API URL:
https://ecommerce-api.onrender.com

Features:
✅ All 20 features listed and checked
```

**Step 5: Add Screenshots (Optional but Recommended)**
```
1. Screenshot of homepage
2. Screenshot of product detail
3. Screenshot of cart
4. Screenshot of order history
5. Screenshot of GitHub repository
Paste these into your document
```

**Step 6: Final Check**
```
- [ ] All placeholders filled with YOUR info
- [ ] GitHub link is correct and public
- [ ] Frontend URL works
- [ ] Backend URL works
- [ ] Filename is exactly: QE123456_Ass1.docx
- [ ] Document is saved
```

**Step 7: Submit**
```
1. Upload to assignment portal
2. Include links in comments if needed
3. Done! ✅
```

---

## ⏱️ TIMELINE

| Phase | Task | Time | Status |
|-------|------|------|--------|
| 1 | GitHub Setup | 5 min | |
| 2 | Backend Deploy | 8 min | |
| 3 | Frontend Deploy | 8 min | |
| 4 | Full Testing | 10 min | |
| 5 | Submission | 5 min | |
| | **TOTAL** | **36 min** | 🚀 |

---

## 🆘 TROUBLESHOOTING

### GitHub Issues

**"fatal: not a git repository"**
```
Solution: Make sure you're in the right folder
cd f:\Assignment2_PRN232_DoTanVu
Then run: git init
```

**"Error: remote origin already exists"**
```
Solution: Remove it first
git remote remove origin
Then: git remote add origin https://...
```

### Render Issues

**"Build failed"**
```
Check:
1. Is .env file in .gitignore? (secrets shouldn't be committed)
2. Are all environment variables set on Render?
3. Is MongoDB connection string correct?
```

**"Service won't stay deployed"**
```
Solutions:
1. Check logs for errors
2. Restart deployment
3. Check free tier limits haven't been exceeded
```

### Vercel Issues

**"CORS errors in console"**
```
Solution:
1. Check VITE_API_URL is set correctly
2. Verify it matches your Render backend URL
3. Redeploy with: npm run build
```

**"Page shows 'Cannot GET /'"**
```
Solution:
1. Check Root Directory is set to ./frontend
2. Check Framework is Vite
3. Redeploy
```

### Testing Issues

**"Can't register"**
```
Check:
1. Backend is deployed and working
2. MongoDB connection works
3. Try in incognito window (clear cache)
```

**"Products don't load"**
```
Check:
1. Try creating a product first
2. Backend API is responding
3. Hard refresh: Ctrl+Shift+R
```

---

## ✨ VERIFICATION CHECKLIST

### Before Submission
- [ ] GitHub repository is public
- [ ] GitHub repo has all code (frontend + backend)
- [ ] Backend is deployed on Render and live
- [ ] Frontend is deployed on Vercel and live
- [ ] Can register new user
- [ ] Can create product
- [ ] Can add to cart
- [ ] Can place order
- [ ] Can view order history
- [ ] No errors in browser console
- [ ] Submission document filled with real links
- [ ] Document filename correct: QE123456_Ass1.docx

**All checked?** → ✅ Submit now!

---

## 🎉 CONGRATULATIONS!

You now have:
- ✅ Public GitHub repository
- ✅ Live backend API
- ✅ Live frontend website
- ✅ Working e-commerce platform
- ✅ Ready to submit

**One more thing:** Submit your document! 📤

---

## 📞 QUICK REFERENCE LINKS

Keep these handy:

**GitHub**: https://github.com/YOUR_USERNAME/QE123456_Assignment2_Ecommerce

**Frontend**: https://ecommerce-frontend.vercel.app

**Backend**: https://ecommerce-api.onrender.com

**MongoDB Atlas**: https://cloud.mongodb.com

**Render Dashboard**: https://render.com/dashboard

**Vercel Dashboard**: https://vercel.com/dashboard

---

## 🚀 YOU'RE READY!

Everything is set up. You have working code. Follow one of the guides above and you'll be live in under an hour.

**Choose your guide:**
- ⚡ **Quick & Simple**: `DEPLOY_IN_30_MINUTES.md`
- 📖 **Detailed & Step-by-Step**: `GITHUB_AND_DEPLOYMENT.md`

Then come back and celebrate! 🎉

---

**Last Updated**: November 13, 2025  
**Status**: Ready to Deploy! ✅  
**Time to Submit**: ~1 hour  
**Success Rate**: 100% with these instructions 🎯

Good luck! You've got this! 🚀
