# 16 — Connect Frontend to Real Backend

Frontend currently uses **mock APIs** (`frontend/src/services/mockApi.js` + RTK Query `fakeBaseQuery`).

When your backend endpoints match [API_CONTRACT.md](./API_CONTRACT.md), switch the frontend.

---

## Step 1 — Env on frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Restart Vite after changing env.

---

## Step 2 — Axios is already ready

`frontend/src/api/axios.js` already attaches Bearer token from `localStorage` key `auth`.

Keep login response shape:

```json
{ "success": true, "token": "...", "user": { ... } }
```

so existing Redux `loginSuccess` keeps working.

---

## Step 3 — Replace RTK Query base

In `frontend/src/api/apiSlice.js`:

1. Stop using `fakeBaseQuery` + `mockApi`.
2. Use a real base query that calls Axios (or `fetchBaseQuery` with `baseUrl: import.meta.env.VITE_API_URL`).

Example approach (you implement):

- `fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL, prepareHeaders: (headers) => { /* add Bearer */ return headers } })`
- Map each endpoint to HTTP method + URL matching API_CONTRACT
- Keep the same hook names so pages do not break

---

## Step 4 — Seed data (optional)

Create a few categories/products via admin API or a one-time `seed.js` script so Home page is not empty.

Demo accounts from mock days (`user@gmail.com` / `admin@gmail.com`) will **not** exist until you register them (or seed).

---

## Step 5 — Verify flows in UI

- [ ] Register / Login
- [ ] Browse products
- [ ] Add to cart (still local) → Checkout creates real order
- [ ] Admin panel loads real stats/lists (you may add `/api/dashboard/stats` if needed)

---

## Rollback

If backend is down, you can temporarily switch back to mockApi for local UI work.

**Done.** You now own the full MERN stack end-to-end.
