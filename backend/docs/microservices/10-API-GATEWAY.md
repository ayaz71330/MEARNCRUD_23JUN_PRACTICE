# 10 — API Gateway (`:5000`) — Node.js

Folder: `backend/services/api-gateway/`

The gateway is a **thin Express (or http-proxy) app**. It does not talk to MongoDB.

---

## Step 1 — Init

```bash
cd backend/services/api-gateway
npm init -y
npm install express http-proxy-middleware cors helmet dotenv morgan express-rate-limit
npm install -D nodemon
```

---

## Step 2 — Responsibility

1. CORS for `FRONTEND_URL`
2. Rate limit
3. Proxy path prefixes to services
4. Optional: verify JWT at edge (or leave JWT to each service)

---

## Step 3 — Proxy map

Using `http-proxy-middleware` (you write the code):

| Incoming path | Target |
|---------------|--------|
| `/api/auth` | `AUTH_SERVICE_URL` |
| `/api/users` | `USER_SERVICE_URL` |
| `/api/categories` | `CATEGORY_SERVICE_URL` |
| `/api/products` | `PRODUCT_SERVICE_URL` |
| `/api/orders` | `ORDER_SERVICE_URL` |
| `/api/reviews` | `REVIEW_SERVICE_URL` |
| `/api/coupons` | `COUPON_SERVICE_URL` |
| `/api/health` | gateway local response |

Example idea (implement yourself):

```text
app.use('/api/auth', createProxyMiddleware({
  target: process.env.AUTH_SERVICE_URL,
  changeOrigin: true,
}));
```

If services already include `/api/auth` in their routes, proxy `/api/auth` → `http://localhost:5001` and **do not** pathRewrite away `/api/auth`.

If services only have `/register`, use `pathRewrite: { '^/api/auth': '' }`.

---

## Step 4 — Health

```text
GET /api/health → { success: true, message: "ShopVerse Gateway" }
```

---

## Step 5 — Start order

1. MongoDB  
2. All domain services (5001–5007)  
3. API Gateway (5000)  

Frontend `VITE_API_URL=http://localhost:5000/api`

---

## Checklist

- [ ] Browser can call gateway without CORS errors
- [ ] `/api/auth/login` reaches auth-service
- [ ] `/api/products` reaches product-service
- [ ] Unknown paths return 404 JSON

**Next:** [11-RUN-AND-TEST.md](./11-RUN-AND-TEST.md)
