# ShopVerse API Contract

> Use this file as the **source of truth** for request/response shapes while you implement.  
> Follow steps in [IMPLEMENTATION-ROADMAP.md](./IMPLEMENTATION-ROADMAP.md).

Base URL: `/api`

All responses follow this format:
```json
{ "success": true|false, "data": {}, "message": "string" }
```

Protected routes require: `Authorization: Bearer <jwt_token>`

---

## Auth

### Register
`POST /api/auth/register`

**Request:**
```json
{
  "name": "John Doe",
  "email": "user@gmail.com",
  "password": "123456"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "_id": "123",
    "name": "John Doe",
    "email": "user@gmail.com",
    "role": "user"
  }
}
```

### Login
`POST /api/auth/login`

**Request:**
```json
{
  "email": "user@gmail.com",
  "password": "123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "_id": "123",
    "name": "John Doe",
    "email": "user@gmail.com",
    "role": "user"
  }
}
```

### Forgot Password
`POST /api/auth/forgot-password`

**Request:** `{ "email": "user@gmail.com" }`

**Response:** `{ "success": true, "message": "Reset link sent" }`

### Reset Password
`POST /api/auth/reset-password/:token`

**Request:** `{ "password": "newpassword123" }`

### Change Password
`PUT /api/auth/change-password` (Protected)

**Request:**
```json
{
  "currentPassword": "123456",
  "newPassword": "newpass123"
}
```

### Get Current User
`GET /api/auth/me` (Protected)

---

## Products

### Get All Products
`GET /api/products?search=&category=&sort=newest&minPrice=0&maxPrice=500&page=1&limit=8`

**Response:**
```json
{
  "success": true,
  "data": [{ "_id": "prod1", "name": "...", "price": 99.99, "images": [], "rating": 4.5 }],
  "total": 12,
  "totalPages": 2,
  "currentPage": 1
}
```

### Get Product by ID/Slug
`GET /api/products/:id`

### Get Featured / New Arrivals / Best Sellers
`GET /api/products/featured`
`GET /api/products/new-arrivals`
`GET /api/products/best-sellers`

### Create Product (Admin)
`POST /api/products`

**Request:**
```json
{
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "comparePrice": 129.99,
  "category": "categoryId",
  "stock": 50,
  "images": ["url1"],
  "featured": false,
  "newArrival": true,
  "bestSeller": false,
  "tags": ["tag1"]
}
```

### Update Product (Admin)
`PUT /api/products/:id`

### Delete Product (Admin)
`DELETE /api/products/:id`

---

## Categories

### Get All Categories
`GET /api/categories`

**Response:**
```json
{
  "success": true,
  "data": [{ "_id": "cat1", "name": "Electronics", "slug": "electronics", "productCount": 12 }]
}
```

### Create / Update / Delete Category (Admin)
`POST /api/categories`
`PUT /api/categories/:id`
`DELETE /api/categories/:id`

---

## Orders

### Get Orders (User: own orders, Admin: all)
`GET /api/orders`

### Get Order by ID
`GET /api/orders/:id`

### Create Order (Protected)
`POST /api/orders`

**Request:**
```json
{
  "items": [{ "productId": "prod1", "name": "Product", "price": 99.99, "quantity": 2, "image": "url" }],
  "subtotal": 199.98,
  "shipping": 9.99,
  "tax": 16.00,
  "total": 225.97,
  "paymentMethod": "credit_card",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

### Update Order Status (Admin)
`PATCH /api/orders/:id/status`

**Request:** `{ "status": "shipped" }`

---

## Reviews

### Get Reviews by Product
`GET /api/reviews/product/:productId`

### Create Review (Protected)
`POST /api/reviews`

**Request:**
```json
{
  "productId": "prod1",
  "rating": 5,
  "title": "Great product!",
  "comment": "Highly recommended."
}
```

### Delete Review (Admin)
`DELETE /api/reviews/:id`

---

## Coupons

### Get All Coupons (Admin)
`GET /api/coupons`

### Validate Coupon (Protected)
`POST /api/coupons/validate`

**Request:** `{ "code": "WELCOME10", "orderAmount": 100 }`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "coupon1",
    "code": "WELCOME10",
    "discountType": "percentage",
    "discountValue": 10,
    "maxDiscount": 25
  }
}
```

### Create / Update / Delete Coupon (Admin)
`POST /api/coupons`
`PUT /api/coupons/:id`
`DELETE /api/coupons/:id`

---

## Users

### Get All Users (Admin)
`GET /api/users`

### Get User Profile
`GET /api/users/:id`

### Update Profile (Protected)
`PUT /api/users/:id`

**Request:**
```json
{
  "name": "Updated Name",
  "phone": "+1 555-0101",
  "addresses": [{ "label": "Home", "street": "123 Main", "city": "NY", "state": "NY", "zipCode": "10001", "country": "USA", "isDefault": true }]
}
```

### Delete User (Admin)
`DELETE /api/users/:id`

---

## Cart & Wishlist

Cart and wishlist are managed client-side (localStorage + Redux). No backend endpoints required unless persistence is needed.

Optional future endpoints:
- `GET /api/cart` - Sync cart from server
- `POST /api/cart` - Save cart to server
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist` - Add to wishlist

---

## Dashboard (Admin)

Optional endpoint for admin stats:
`GET /api/dashboard/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "revenue": 45280,
    "orders": 150,
    "users": 89,
    "products": 45,
    "revenueChart": [{ "month": "Jan", "revenue": 4200 }],
    "salesChart": [{ "month": "Jan", "sales": 45 }],
    "ordersChart": [{ "month": "Jan", "orders": 38 }]
  }
}
```

---

## Error Responses

```json
{ "success": false, "message": "Error description" }
```

| Status | Description |
|--------|-------------|
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |
