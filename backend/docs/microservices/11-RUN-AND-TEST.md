# 11 — Run & Test All Services

## Start each service (separate terminals)

```bash
cd backend/services/auth-service && npm run dev
cd backend/services/user-service && npm run dev
cd backend/services/category-service && npm run dev
cd backend/services/product-service && npm run dev
cd backend/services/order-service && npm run dev
cd backend/services/review-service && npm run dev
cd backend/services/coupon-service && npm run dev
cd backend/services/api-gateway && npm run dev
```

Optional later: one root script with `concurrently`.

## Smoke tests (through gateway)

```bash
curl http://localhost:5000/api/health

curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"user@gmail.com","password":"123456"}'

curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@gmail.com","password":"123456"}'
```

Then use the token:

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Full checklist

Reuse [../15-TESTING-CHECKLIST.md](../15-TESTING-CHECKLIST.md) but call **port 5000** (gateway) for every request.

## Checklist

- [ ] All services UP
- [ ] Gateway proxies all domains
- [ ] Auth + products + orders flows work end-to-end

**Next:** [12-CONNECT-FRONTEND.md](./12-CONNECT-FRONTEND.md)
