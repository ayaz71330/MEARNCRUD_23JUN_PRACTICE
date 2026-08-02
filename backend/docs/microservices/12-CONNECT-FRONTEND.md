# 12 — Connect Frontend to Gateway

Same idea as [../16-CONNECT-FRONTEND.md](../16-CONNECT-FRONTEND.md), but base URL is the **gateway**.

## Step 1

`frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Step 2

Switch RTK Query from mock/`fakeBaseQuery` to real HTTP against `VITE_API_URL`.

Keep response shapes from API_CONTRACT so Redux login/cart/admin pages keep working.

## Step 3 — Verify UI

- [ ] Login / Register via gateway
- [ ] Product listing
- [ ] Checkout creates order on order-service
- [ ] Admin panel (admin JWT)

## Done

You have a **Node.js microservice backend** for ShopVerse with an API gateway.
