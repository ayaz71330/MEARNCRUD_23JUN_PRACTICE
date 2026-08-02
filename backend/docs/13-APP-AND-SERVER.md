# 13 — Wire `app.js` and `server.js`

These two files start the API. Create them only after routes/controllers exist (or create stubs that mount empty routers while you build).

---

## `src/app.js`

### Steps

1. `const express = require('express')`
2. Create `const app = express()`
3. Middleware order (top → bottom):
   - `helmet()`
   - `cors({ origin: frontendUrl, credentials: true })`
   - `express.json()`
   - `morgan('dev')` in development
   - rate limiter on `/api`
4. Health check: `GET /api/health` → `{ success: true, message: 'OK' }`
5. Mount routes:
   - `/api/auth`
   - `/api/users`
   - `/api/products`
   - `/api/categories`
   - `/api/orders`
   - `/api/reviews`
   - `/api/coupons`
6. Optional: Swagger (Step 14)
7. 404 handler for unknown routes
8. Error handler middleware **last**
9. `module.exports = app`

Do **not** call `app.listen` here.

---

## `src/server.js`

### Steps

1. Require `app`, `connectDB`, `port` from config.
2. `await connectDB()` (or call then listen).
3. `app.listen(port, () => console.log(...))`
4. Handle `unhandledRejection` (log + close server).

---

## Run

```bash
cd backend
npm run dev
```

Expected:

```text
MongoDB Connected: ...
Server running in development mode on port 5000
```

Test health:

```bash
curl http://localhost:5000/api/health
```

---

## Checklist

- [ ] Server starts without crash
- [ ] Health endpoint works
- [ ] CORS allows frontend origin
- [ ] Errors return JSON, not HTML stack dumps in production

**Next:** [14-SWAGGER.md](./14-SWAGGER.md) (optional) or [15-TESTING-CHECKLIST.md](./15-TESTING-CHECKLIST.md)
