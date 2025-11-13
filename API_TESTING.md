/**
 * API Testing Guide
 * Use Postman or curl to test these endpoints
 * Replace http://localhost:5000 with your deployed URL
 */

// ============ AUTHENTICATION ============

// 1. Register User
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123",
  "name": "John Doe"
}

// Response:
// {
//   "message": "User registered successfully",
//   "token": "eyJhbGciOiJIUzI1NiIs...",
//   "user": { ... }
// }

// ============================================

// 2. Login User
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

// Response: Same as register (returns token)

// ============================================

// 3. Logout
POST http://localhost:5000/api/auth/logout
Content-Type: application/json

{}

// Response: {"message": "Logged out successfully"}

// ============ PRODUCTS ============

// 4. Get All Products (Public)
GET http://localhost:5000/api/products?search=shirt&page=1&limit=10

// Response:
// {
//   "products": [ ... ],
//   "pagination": {
//     "total": 100,
//     "page": 1,
//     "limit": 10,
//     "pages": 10
//   }
// }

// ============================================

// 5. Get Product by ID (Public)
GET http://localhost:5000/api/products/507f1f77bcf86cd799439011

// Response:
// {
//   "_id": "507f1f77bcf86cd799439011",
//   "name": "T-Shirt",
//   "description": "Comfortable cotton t-shirt",
//   "price": 29.99,
//   ...
// }

// ============================================

// 6. Create Product (Auth Required)
POST http://localhost:5000/api/products
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "name": "Summer Dress",
  "description": "Beautiful summer dress for women",
  "price": 49.99,
  "image": "https://example.com/dress.jpg"
}

// Response: {"message": "Product created successfully", "product": {...}}

// ============================================

// 7. Update Product (Auth Required, Owner Only)
PUT http://localhost:5000/api/products/507f1f77bcf86cd799439011
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "name": "Summer Dress Updated",
  "price": 39.99
}

// Response: {"message": "Product updated successfully", "product": {...}}

// ============================================

// 8. Delete Product (Auth Required, Owner Only)
DELETE http://localhost:5000/api/products/507f1f77bcf86cd799439011
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

// Response: {"message": "Product deleted successfully"}

// ============ ORDERS ============

// 9. Create Order (Auth Required)
POST http://localhost:5000/api/orders
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "productId": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ]
}

// Response:
// {
//   "message": "Order created successfully",
//   "order": {
//     "_id": "507f1f77bcf86cd799439013",
//     "userId": "507f1f77bcf86cd799439001",
//     "items": [ ... ],
//     "totalAmount": 108.97,
//     "status": "pending"
//   }
// }

// ============================================

// 10. Get User Orders (Auth Required)
GET http://localhost:5000/api/orders
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

// Response: Array of orders

// ============================================

// 11. Get Order by ID (Auth Required)
GET http://localhost:5000/api/orders/507f1f77bcf86cd799439013
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

// Response: Single order object

// ============================================

// 12. Update Order Status (Auth Required)
PUT http://localhost:5000/api/orders/507f1f77bcf86cd799439013
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "status": "paid"
}

// Response: {"message": "Order status updated", "order": {...}}

// ============ HEALTH CHECK ============

// 13. Check API Health (Public)
GET http://localhost:5000/api/health

// Response: {"message": "API is running"}

// ============ POSTMAN COLLECTION ============

/*
Import this as a Postman environment:

{
  "name": "E-Commerce API",
  "values": [
    {
      "key": "base_url",
      "value": "http://localhost:5000/api",
      "type": "string",
      "enabled": true
    },
    {
      "key": "token",
      "value": "",
      "type": "string",
      "enabled": true
    }
  ]
}

Then use:
- {{base_url}}/auth/register
- {{base_url}}/products
- etc.

Set {{token}} after logging in by using:
Tests tab: pm.environment.set("token", pm.response.json().token);
*/

// ============ CURL EXAMPLES ============

/*
1. Register:
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'

2. Login:
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

3. Get Products:
curl http://localhost:5000/api/products

4. Create Product (with token):
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Product","description":"Desc","price":29.99}'

5. Create Order:
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items":[{"productId":"ID","quantity":2}]}'
*/

// ============ ERROR RESPONSES ============

/*
400 Bad Request:
{
  "message": "Email and password are required"
}

401 Unauthorized:
{
  "message": "Invalid credentials"
}
or
{
  "message": "No token provided"
}

403 Forbidden:
{
  "message": "You are not authorized to update this product"
}

404 Not Found:
{
  "message": "Product not found"
}

500 Internal Server Error:
{
  "message": "Registration failed",
  "error": "User already exists"
}
*/
