# 05 — Middleware & Utils

---

## 1. `src/utils/generateToken.js`

**Job:** create JWT for a user id.

Steps:

1. Import `jsonwebtoken` and `jwtSecret` / `jwtExpire` from config.
2. Export function `generateToken(userId)` → `jwt.sign({ id: userId }, secret, { expiresIn })`.

---

## 2. `src/utils/asyncHandler.js` (recommended)

Wrap async controllers so you don’t write `try/catch` everywhere:

```text
(fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
```

---

## 3. `src/middleware/auth.js` — `protect`

**Job:** only allow logged-in users.

Algorithm:

1. Read `Authorization` header.
2. Expect `Bearer <token>`.
3. If missing → `401` `{ success: false, message: 'Not authorized' }`.
4. `jwt.verify(token, jwtSecret)`.
5. Load user from DB by decoded id (`User.findById(...).select('-password')`).
6. If no user → `401`.
7. Set `req.user = user` and call `next()`.

Export: `{ protect }`

---

## 4. `src/middleware/role.js` — `authorize`

**Job:** admin-only (or role list).

```text
authorize(...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) return 403
  next()
}
```

Usage later: `protect, authorize('admin')`

---

## 5. `src/middleware/errorHandler.js`

Express error middleware signature: `(err, req, res, next)`.

Handle:

- Mongoose validation errors → `400`
- Duplicate key (`err.code === 11000`) → `400` “already exists”
- JWT errors → `401`
- Default → `err.status || 500`

Always respond with `{ success: false, message }`.

---

## 6. Validation (choose one approach)

**Option A — `express-validator`** in route chain  
**Option B — Joi / Yup schemas** in `src/validations/` + middleware that runs schema on `req.body`

Minimum fields to validate:

- Auth register/login: email, password
- Product create: name, price, category, stock
- Order create: items array, shippingAddress, paymentMethod

---

## Checklist

- [ ] `protect` rejects requests without token
- [ ] Valid token sets `req.user`
- [ ] `authorize('admin')` blocks role `user`
- [ ] Central error handler registered last in `app.js` (Step 13)

**Next:** [06-AUTH.md](./06-AUTH.md)
