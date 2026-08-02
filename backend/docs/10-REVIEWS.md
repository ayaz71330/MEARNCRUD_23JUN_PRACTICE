# 10 — Reviews Module

Files:

- `src/controllers/review.controller.js`
- `src/routes/review.routes.js`

Mount: `app.use('/api/reviews', reviewRoutes)`

---

## Routes

| Method | Path | Auth |
|--------|------|------|
| GET | `/product/:productId` | public |
| GET | `/` | protect + admin (optional list-all) |
| POST | `/` | protect |
| DELETE | `/:id` | protect + admin |

---

## `createReview`

1. Body: `productId`, `rating`, `title`, `comment`.
2. Ensure product exists.
3. Ensure user has not already reviewed (unique index will also enforce).
4. Save review with `user: req.user._id`.
5. Recalculate product `rating` and `reviewCount` (average of all reviews for that product).

---

## `getReviews` by product

- `Review.find({ product: productId }).populate('user', 'name avatar').sort('-createdAt')`

---

## `deleteReview`

- Delete review.
- Recalculate product aggregates.

---

## Checklist

- [ ] Reviews list for a product
- [ ] Authenticated create works
- [ ] Duplicate review blocked
- [ ] Product rating updates after create/delete

**Next:** [11-COUPONS.md](./11-COUPONS.md)
