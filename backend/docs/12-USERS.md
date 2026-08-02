# 12 — Users Module

Files:

- `src/controllers/user.controller.js`
- `src/routes/user.routes.js`

Mount: `app.use('/api/users', userRoutes)`

---

## Routes

| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/` | protect + admin | list users (no passwords) |
| GET | `/:id` | protect | self or admin |
| PUT | `/:id` | protect | self or admin; update profile / addresses |
| DELETE | `/:id` | protect + admin | do not delete last admin carelessly |

---

## `updateUser`

Allow fields: `name`, `phone`, `avatar`, `addresses`.

Do **not** allow role change unless you explicitly want an admin-only role endpoint.

Rules:

- Normal user can only update `req.user._id`
- Admin can update any id

---

## Checklist

- [ ] Admin list users
- [ ] User updates own profile
- [ ] User cannot update someone else
- [ ] Passwords never appear in responses

**Next:** [13-APP-AND-SERVER.md](./13-APP-AND-SERVER.md)
