# 02 — Shared Patterns (Every Node Service)

Repeat this setup inside **each** service folder.

---

## Step 1 — Init service

```bash
cd backend/services/auth-service   # example
npm init -y
npm install express mongoose@8 cors dotenv bcryptjs jsonwebtoken helmet morgan
npm install -D nodemon
```

Add scripts:

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

Use **mongoose@8** on Node 18.

---

## Step 2 — Suggested structure per service

```
auth-service/
├── .env
├── .env.example
├── package.json
└── src/
    ├── server.js
    ├── app.js
    ├── config/
    │   ├── env.js
    │   └── db.js
    ├── models/
    ├── controllers/
    ├── routes/
    ├── middleware/
    └── utils/
```

Same pattern as the old monolith docs — but **only** for this service’s domain.

---

## Step 3 — `.env` template (per service)

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/shopverse
JWT_SECRET=same_secret_everywhere
JWT_EXPIRE=7d
BCRYPT_SALT_ROUNDS=10
```

**Critical:** `JWT_SECRET` must match on auth-service and every service that uses `protect` middleware.

---

## Step 4 — Health endpoint

Every service:

```text
GET /health  →  { "success": true, "service": "auth-service" }
```

Gateway can later check these.

---

## Step 5 — Error + CORS

- JSON error handler in each service
- CORS: either allow only gateway origin, or allow frontend if you call services directly while testing
- Prefer: services accept requests from gateway; gateway handles CORS for the browser

---

## Step 6 — JWT middleware (copy into services that need auth)

Reuse steps from [../05-MIDDLEWARE.md](../05-MIDDLEWARE.md):

- `protect` — verify Bearer token
- `authorize('admin')` — role check

Auth-service **issues** tokens; other services **verify** the same secret.

---

## Checklist

- [ ] Each service has its own `package.json` and port
- [ ] Mongo connects
- [ ] `/health` works
- [ ] Shared JWT secret documented

**Next:** [03-AUTH-SERVICE.md](./03-AUTH-SERVICE.md)
