# 03 — Auth Service (`:5001`)

Folder: `backend/services/auth-service/`

Logic detail: [../06-AUTH.md](../06-AUTH.md)  
Contract: [../API_CONTRACT.md](../API_CONTRACT.md) → Auth

## Routes (on this service — no `/api` prefix required if gateway strips it)

Choose one style and stay consistent with gateway:

**Style A (recommended):** service listens with full path  
`POST /api/auth/register`, `POST /api/auth/login`, …

**Style B:** service listens on `/register`, gateway rewrites `/api/auth` → service

Document which style you use in gateway config.

## Implement

- [ ] User model (password hashed)
- [ ] `POST /api/auth/register`
- [ ] `POST /api/auth/login` → JWT
- [ ] `GET /api/auth/me` (protect)
- [ ] forgot / reset / change password

## Test alone

```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"t@test.com","password":"123456"}'
```

**Next:** [04-USER-SERVICE.md](./04-USER-SERVICE.md)
