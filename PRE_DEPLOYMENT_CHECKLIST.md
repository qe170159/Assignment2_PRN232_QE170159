# ✅ PRE-DEPLOYMENT CHECKLIST

Use this checklist to verify everything works before final submission.

---

## 🔧 Local Testing Checklist

### Backend Setup
- [ ] Navigate to `backend` folder
- [ ] Run `npm install` successfully
- [ ] Create `.env` file with MongoDB URI and JWT_SECRET
- [ ] Run `npm run dev` - server starts on port 5000
- [ ] No console errors on startup

### Backend API Testing
- [ ] `GET http://localhost:5000/api/health` returns OK
- [ ] Can register new user via `POST /api/auth/register`
- [ ] Can login via `POST /api/auth/login`
- [ ] Can create product via `POST /api/products` (with token)
- [ ] Can fetch products via `GET /api/products`
- [ ] Can create order via `POST /api/orders` (with token)

### Frontend Setup
- [ ] Navigate to `frontend` folder
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` - opens on http://localhost:3000
- [ ] No console errors on startup

### Frontend Feature Testing
- [ ] **Register Page**
  - [ ] Can register with email and password
  - [ ] Error shown for duplicate email
  - [ ] Token saved to localStorage
  - [ ] Redirected to home page

- [ ] **Login Page**
  - [ ] Can login with correct credentials
  - [ ] Error shown for wrong password
  - [ ] Token saved to localStorage
  - [ ] Redirected to home page

- [ ] **Home Page**
  - [ ] Products load from API
  - [ ] Search works
  - [ ] Pagination works
  - [ ] Can click product to view details

- [ ] **Product Detail Page**
  - [ ] Product info displays correctly
  - [ ] Can add to cart
  - [ ] Quantity selector works

- [ ] **Cart Page**
  - [ ] Added products show up
  - [ ] Quantity can be updated
  - [ ] Items can be removed
  - [ ] Total price calculates correctly
  - [ ] Cart persists after page refresh

- [ ] **Checkout Page**
  - [ ] Cart items show
  - [ ] Total price displays
  - [ ] Can place order
  - [ ] Success message shows
  - [ ] Order created (check backend)

- [ ] **Order History Page**
  - [ ] Can view past orders
  - [ ] Order details correct
  - [ ] Status displayed

- [ ] **Product Management Page** (logged-in only)
  - [ ] Can create product
  - [ ] Can edit product
  - [ ] Can delete product
  - [ ] Products appear on home page

- [ ] **Navigation**
  - [ ] Menu items visible
  - [ ] Cart counter updates
  - [ ] User name displayed when logged in
  - [ ] Logout button works
  - [ ] Protected pages redirect to login when logged out

---

## 🌍 Deployment Checklist

### MongoDB Atlas Setup
- [ ] Created free tier cluster
- [ ] Created database user
- [ ] IP address whitelisted (0.0.0.0/0)
- [ ] Connection string ready
- [ ] Test connection works

### Backend Deployment (Render)
- [ ] Code committed and pushed to GitHub
- [ ] Repository is public
- [ ] Created account at render.com
- [ ] Created new Web Service
- [ ] Connected GitHub repository
- [ ] Set environment variables:
  - [ ] `MONGODB_URI`
  - [ ] `JWT_SECRET`
  - [ ] `NODE_ENV=production`
- [ ] Deployment successful
- [ ] API responds at deployed URL
- [ ] Health check endpoint works: `GET /api/health`

### Frontend Deployment (Vercel)
- [ ] Created account at vercel.com
- [ ] Imported GitHub repository
- [ ] Build settings correct (Vite framework)
- [ ] Environment variables set:
  - [ ] `VITE_API_URL` = backend URL from Render
- [ ] Deployment successful
- [ ] Frontend loads at deployed URL
- [ ] API calls work (check Network tab)

### Post-Deployment Testing
- [ ] Register works at deployed URL
- [ ] Login works at deployed URL
- [ ] Products load from deployed backend
- [ ] Can create product (if logged in)
- [ ] Can add to cart
- [ ] Can place order
- [ ] Can view order history
- [ ] Search works
- [ ] Pagination works
- [ ] Navigation is responsive
- [ ] No CORS errors in console

---

## 📋 Documentation Checklist

- [ ] README.md is complete
- [ ] QUICKSTART.md is clear
- [ ] LOCAL_SETUP.md has all steps
- [ ] DEPLOYMENT.md is accurate
- [ ] API_TESTING.md has examples
- [ ] IMPLEMENTATION_GUIDE.md is detailed
- [ ] ASSIGNMENT_SUBMISSION_TEMPLATE.md filled out
- [ ] backend/README.md exists
- [ ] frontend/README.md exists

---

## 🔗 Links Ready Checklist

- [ ] GitHub repository URL ready
- [ ] Frontend deployed URL ready
- [ ] Backend API URL ready
- [ ] All links are working
- [ ] Links don't have temporary/staging path

---

## 📄 Submission Document Checklist

Before creating final `.docx` file:

- [ ] Student ID is in filename: `QE123456_Ass1.docx`
- [ ] GitHub repository link is correct and public
- [ ] Frontend URL is working and displays app
- [ ] Backend API URL is accessible
- [ ] API test examples provided
- [ ] Screenshots of deployed app included (optional but recommended)
- [ ] Features list checked off
- [ ] Project description clear
- [ ] All sections completed
- [ ] Document is named correctly
- [ ] Document is in Word format (.docx)

---

## 🧪 Final Smoke Tests

Run these final checks before submission:

### Test 1: New User Journey
1. Go to deployed frontend URL
2. Click Register
3. Create new account
4. Should be logged in automatically
5. Should see home page with products
6. ✅ **If all pass** → Move to Test 2

### Test 2: Shopping Flow
1. Click on any product
2. Add to cart
3. Go to cart page
4. Proceed to checkout
5. Click Place Order
6. See success message
7. Click View Orders
8. See the order just placed
9. ✅ **If all pass** → Move to Test 3

### Test 3: Product Management
1. Go to Manage Products
2. Create a new product with details
3. Refresh page - product should still be there
4. Edit the product
5. Go home - product should have updated info
6. Go back to Manage Products
7. Delete the product
8. Confirm it's gone from home page
9. ✅ **If all pass** → READY FOR SUBMISSION!

---

## ⚠️ Common Issues to Check

- [ ] No 404 errors when accessing routes
- [ ] No CORS errors in browser console
- [ ] No 401/403 errors for public pages
- [ ] No database connection errors
- [ ] No "token not found" errors
- [ ] Images load if provided URLs
- [ ] Forms validate input properly
- [ ] Error messages are user-friendly
- [ ] Success messages display correctly
- [ ] Navigation works from all pages

---

## 📝 Final Sign-Off

- [ ] All local tests passed
- [ ] Deployment successful
- [ ] All deployed features working
- [ ] Documentation complete
- [ ] Links verified and active
- [ ] Submission document ready
- [ ] Ready to submit to instructor

---

## 🚀 Submission Ready!

When all boxes are checked:

1. **Create Word Document**
   - Copy content from `ASSIGNMENT_SUBMISSION_TEMPLATE.md`
   - Fill in all actual links and URLs
   - Save as `QE123456_Ass1.docx` (use your actual ID)
   - Include screenshots of your deployed app (optional)

2. **Double-Check**
   - GitHub link is public
   - Frontend URL works
   - Backend API works
   - Order history shows real orders

3. **Submit**
   - Upload the Word document to assignment portal
   - Include GitHub repo link in submission comments
   - Submit!

---

## 🎉 Success!

Your e-commerce platform is complete, tested, deployed, and ready for submission!

**Estimated time from checklist to submission**: 30 minutes

Good luck with your assignment! 🚀
