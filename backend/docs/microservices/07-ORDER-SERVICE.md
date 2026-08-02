# 07 — Order Service (`:5005`)

Folder: `backend/services/order-service/`  
Reference: [../09-ORDERS.md](../09-ORDERS.md)

## Endpoints

- `GET /api/orders` — user own / admin all
- `GET /api/orders/:id`
- `POST /api/orders`
- `PATCH /api/orders/:id/status` — admin

## Cross-service ideas (optional)

On create order:

1. Verify JWT (user id)
2. Optionally call product-service to check stock / reduce stock
3. Optionally call coupon-service to validate code

Use `axios` or `fetch` to `PRODUCT_SERVICE_URL` / `COUPON_SERVICE_URL`.

## Checklist

- [ ] Create order works
- [ ] Users cannot see others’ orders
- [ ] Admin status update works

**Next:** [08-REVIEW-SERVICE.md](./08-REVIEW-SERVICE.md)
