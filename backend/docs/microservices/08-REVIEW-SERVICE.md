# 08 — Review Service (`:5006`)

Folder: `backend/services/review-service/`  
Reference: [../10-REVIEWS.md](../10-REVIEWS.md)

## Endpoints

- `GET /api/reviews/product/:productId`
- `POST /api/reviews` — protect
- `DELETE /api/reviews/:id` — admin
- Optional: `GET /api/reviews` — admin all

## After create/delete

Update product rating via:

- shared DB update on Product collection, or
- HTTP call to product-service internal endpoint (you invent e.g. `PATCH /api/products/:id/rating`)

## Checklist

- [ ] One review per user per product
- [ ] Product aggregates update

**Next:** [09-COUPON-SERVICE.md](./09-COUPON-SERVICE.md)
