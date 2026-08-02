# 04 — User Service (`:5002`)

Folder: `backend/services/user-service/`  
Reference: [../12-USERS.md](../12-USERS.md)

## Endpoints

- `GET /api/users` — admin
- `GET /api/users/:id` — self or admin
- `PUT /api/users/:id` — profile / addresses
- `DELETE /api/users/:id` — admin

## Notes

- Reuse User model (shared DB) or call auth-service for identity (advanced).
- With shared DB: same `User` collection; do not expose passwords.
- Protect with JWT middleware + same `JWT_SECRET`.

## Checklist

- [ ] Admin list works
- [ ] User updates own profile only

**Next:** [05-CATEGORY-SERVICE.md](./05-CATEGORY-SERVICE.md)
