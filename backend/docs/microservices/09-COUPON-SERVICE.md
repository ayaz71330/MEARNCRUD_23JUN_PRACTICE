# 09 — Coupon Service (`:5007`)

Folder: `backend/services/coupon-service/`  
Reference: [../11-COUPONS.md](../11-COUPONS.md)

## Endpoints

- `GET /api/coupons` — admin
- `POST /api/coupons/validate` — protect
- `POST|PUT|DELETE /api/coupons` — admin

## Validate rules

Active, not expired, under usage limit, `orderAmount >= minOrderAmount`.

## Checklist

- [ ] Validate returns coupon data for frontend discount
- [ ] Admin CRUD works

**Next:** [10-API-GATEWAY.md](./10-API-GATEWAY.md)
