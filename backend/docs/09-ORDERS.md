# 09 — Orders Module

Files:

- `src/controllers/order.controller.js`
- `src/routes/order.routes.js`

Mount: `app.use('/api/orders', orderRoutes)`

---

## Routes

| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/` | protect | user → own orders; admin → all |
| GET | `/:id` | protect | owner or admin only |
| POST | `/` | protect | create order |
| PATCH | `/:id/status` | protect + admin | update status |

---

## `createOrder`

1. Read `items`, totals, `paymentMethod`, `shippingAddress` from body (see API_CONTRACT).
2. Attach `user: req.user._id`.
3. Generate unique `orderNumber`.
4. Optionally reduce product stock (recommended).
5. Optionally apply coupon and increment `usedCount`.
6. Save order; return `201` with order data.

Validate:

- `items` non-empty
- each item has product id, qty > 0
- stock available

---

## `getOrders`

- If `req.user.role === 'admin'` → all orders (sort newest first).
- Else → `Order.find({ user: req.user._id })`.

---

## `updateOrderStatus`

- Body: `{ status }` must be one of enum values.
- Update `status` and save.
- Return updated order.

---

## Checklist

- [ ] User only sees own orders
- [ ] Admin sees all
- [ ] Create order persists in DB
- [ ] Status update is admin-only

**Next:** [10-REVIEWS.md](./10-REVIEWS.md)
