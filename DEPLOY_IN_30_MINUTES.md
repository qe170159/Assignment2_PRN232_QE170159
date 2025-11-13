# ⚡ DEPLOY IN 30 MINUTES - QUICK CHECKLIST

Follow this checklist to deploy everything in under 30 minutes.

---

## ✅ PRE-DEPLOYMENT (5 min)

- [ ] Have MongoDB Atlas connection string ready
- [ ] Have a GitHub account
- [ ] Have a Render account
- [ ] Have a Vercel account
- [ ] Backend code is tested locally
- [ ] Frontend code is tested locally

---

## ✅ GITHUB SETUP (5 min)

### Step 1: Create Repository
- [ ] Create GitHub repo: `QE123456_Assignment2_Ecommerce`
- [ ] Make it PUBLIC
- [ ] Copy the repository URL

### Step 2: Push Code
```bash
cd f:\Assignment2_PRN232_DoTanVu
git init
git add .
git commit -m "Initial commit: E-commerce platform"
git branch -M main
git remote add origin https://github.com/USERNAME/QE123456_Assignment2_Ecommerce.git
git push -u origin main
```
- [ ] All files pushed to GitHub
- [ ] Repository is public and accessible

---

## ✅ BACKEND DEPLOYMENT (10 min)

### On Render
1. Go to https://render.com
2. Click "New Web Service"
3. Select your GitHub repository

**Configure:**
- [ ] Name: `ecommerce-api`
- [ ] Runtime: `Node`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Instance Type: `Free`

**Environment Variables:**
- [ ] `MONGODB_URI=your_connection_string`
- [ ] `JWT_SECRET=your_secret_key`
- [ ] `NODE_ENV=production`

**Deploy:**
- [ ] Click "Create Web Service"
- [ ] Wait for deployment (2-3 min)
- [ ] Copy backend URL: `https://ecommerce-api.onrender.com`
- [ ] Test: Open `/api/health` endpoint

**Verification:**
- [ ] Backend URL is live
- [ ] Health check returns `{"message":"API is running"}`
- [ ] ✅ Copy this URL for frontend setup

---

## ✅ FRONTEND DEPLOYMENT (10 min)

### On Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Select your GitHub repository

**Configure:**
- [ ] Framework: `Vite`
- [ ] Root Directory: `./frontend`
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`

**Environment Variables:**
- [ ] `VITE_API_URL=https://ecommerce-api.onrender.com` (use your backend URL from above)

**Deploy:**
- [ ] Click "Deploy"
- [ ] Wait for deployment (2-3 min)
- [ ] Copy frontend URL: `https://ecommerce-frontend.vercel.app`

**Verification:**
- [ ] Frontend URL loads in browser
- [ ] No CORS errors in console
- [ ] ✅ Copy this URL for submission

---

## ✅ FULL APP TESTING (5 min)

Test these on the live URLs:

### Test 1: User Flow
- [ ] Go to frontend URL
- [ ] Click Register
- [ ] Create account with email/password
- [ ] Click Home
- [ ] See products from backend ✅

### Test 2: Product Management
- [ ] Click "Manage Products"
- [ ] Create new product with details
- [ ] Go home
- [ ] New product appears ✅

### Test 3: Shopping Flow
- [ ] Click on any product
- [ ] Add to cart
- [ ] Go to Cart
- [ ] Proceed to checkout
- [ ] Place order
- [ ] See success message ✅

### Test 4: Order History
- [ ] Click Orders
- [ ] See the order you just placed ✅

**If all tests pass**: ✅ Ready for submission!

---

## ✅ SUBMISSION PREP (5 min)

### Create Submission Document

1. Open `ASSIGNMENT_SUBMISSION_TEMPLATE.md`
2. Copy all content
3. Create new Word document (.docx)
4. Paste content and fill in:

```
Student ID: QE123456 (YOUR ACTUAL ID)

GitHub Repository:
[Your GitHub URL from step 2]

Frontend URL:
[Your Vercel URL]

Backend API URL:
[Your Render URL]

Features Completed:
✅ All 20 features checked
```

5. Save as: `QE123456_Ass1.docx` (use YOUR ID)
6. ✅ Ready to submit!

---

## 📊 FINAL CHECKLIST

**GitHub**
- [ ] Repository created and public
- [ ] All code pushed
- [ ] URL copied

**Backend**
- [ ] Deployed on Render
- [ ] Environment variables set
- [ ] Health check working
- [ ] URL copied

**Frontend**
- [ ] Deployed on Vercel
- [ ] Environment variable set (VITE_API_URL)
- [ ] Loads without errors
- [ ] URL copied

**Testing**
- [ ] Can register
- [ ] Can create product
- [ ] Can add to cart
- [ ] Can checkout
- [ ] Can view orders

**Submission**
- [ ] Document created
- [ ] Links filled in
- [ ] Filename correct: `QE123456_Ass1.docx`
- [ ] Ready to upload

---

## 🎯 YOUR LINKS (SAVE THESE!)

**GitHub**: https://github.com/USERNAME/QE123456_Assignment2_Ecommerce

**Frontend**: https://ecommerce-frontend.vercel.app

**Backend**: https://ecommerce-api.onrender.com

**Document Name**: `QE123456_Ass1.docx`

---

## ⏱️ TIME BREAKDOWN

| Task | Time | Status |
|------|------|--------|
| GitHub Setup | 5 min | ⏳ |
| Backend Deploy | 8 min | ⏳ |
| Frontend Deploy | 8 min | ⏳ |
| App Testing | 5 min | ⏳ |
| Submission Prep | 5 min | ⏳ |
| **TOTAL** | **31 min** | 🚀 |

---

## 🆘 QUICK FIXES

**If backend won't deploy:**
- Check .env is in .gitignore
- Check MongoDB connection string
- Restart deployment on Render

**If frontend won't load:**
- Check VITE_API_URL environment variable
- Hard refresh (Ctrl+Shift+R)
- Redeploy on Vercel

**If API returns 401:**
- Make sure backend is running
- Check JWT_SECRET is set
- Clear browser localStorage

**If products don't show:**
- Try creating a product first
- Check API connection in browser console
- Refresh page

---

## ✨ YOU'RE DONE!

After checking all boxes:

1. You have a public GitHub repo ✅
2. Backend is live on Render ✅
3. Frontend is live on Vercel ✅
4. App is fully functional ✅
5. Submission document is ready ✅

**Now submit and celebrate!** 🎉

---

**Estimated Total Time**: 30 minutes  
**Difficulty**: ⭐⭐ Easy  
**Status**: Ready to Deploy! 🚀
