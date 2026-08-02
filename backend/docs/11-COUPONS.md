# 11 — Coupons Module

Files:

- `src/controllers/coupon.controller.js`
- `src/routes/coupon.routes.js`

Mount: `app.use('/api/coupons', couponRoutes)`

---

## Routes

| Method | Path | Auth |
|--------|------|------|
| GET | `/` | protect + admin |
| POST | `/validate` | protect |
| POST | `/` | protect + admin |
| PUT | `/:id` | protect + admin |
| DELETE | `/:id` | protect + admin |

---

## `validateCoupon`

Body: `{ code, orderAmount }`

Checks (in order):

1. Coupon exists for `code` (uppercase compare) and `isActive`
2. Not expired (`expiresAt > now`)
3. `usedCount < usageLimit`
4. `orderAmount >= minOrderAmount`

Return coupon data for frontend discount math.

---

## Admin CRUD

- Create with required fields from API_CONTRACT.
- Store `code` uppercase.
- Update / delete by id.

---

## Checklist

- [ ] Invalid / expired / below-min codes fail with clear message
- [ ] Valid code returns coupon object
- [ ] Admin CRUD works

**Next:** [12-USERS.md](./12-USERS.md)
