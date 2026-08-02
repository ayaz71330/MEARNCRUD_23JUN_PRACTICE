# 06 — Auth Module

Contract details: [API_CONTRACT.md](./API_CONTRACT.md) → Auth section.

Create:

- `src/controllers/auth.controller.js`
- `src/routes/auth.routes.js`

Mount later as: `app.use('/api/auth', authRoutes)`

---

## Routes to wire

| Method | Path | Auth | Controller |
|--------|------|------|------------|
| POST | `/register` | public | register |
| POST | `/login` | public | login |
| POST | `/forgot-password` | public | forgotPassword |
| POST | `/reset-password/:token` | public | resetPassword |
| PUT | `/change-password` | protect | changePassword |
| GET | `/me` | protect | getMe |

---

## Controller logic (implement yourself)

### `register`

1. Read `name`, `email`, `password` from body.
2. If email exists → `400`.
3. Hash password with `bcryptjs.hash(password, saltRounds)`.
4. Create user.
5. Return `201` with `{ success, token, user }` (user without password).

### `login`

1. Find user by email **with password**: `User.findOne({ email }).select('+password')`.
2. If not found → `401` “Invalid credentials”.
3. `bcrypt.compare(password, user.password)`.
4. If mismatch → `401`.
5. Return token + safe user object.

### `getMe`

1. Return `req.user` (already loaded by `protect`).

### `changePassword`

1. Load user with password.
2. Verify `currentPassword`.
3. Hash `newPassword`, save.
4. Return success message (optionally new token).

### `forgotPassword`

1. Find user by email. If missing, still return generic success (don’t leak emails) **or** 404 — pick one and stay consistent.
2. Create reset token (crypto random hex).
3. Store hashed token + expiry on user (`resetPasswordToken`, `resetPasswordExpire`).
4. In real apps send email; for practice log the raw token or return it only in development.

### `resetPassword`

1. Hash incoming token, find user with matching token and unexpired date.
2. Set new password (hashed), clear reset fields.
3. Return success.

---

## Checklist

- [ ] Register creates user in MongoDB
- [ ] Login returns JWT
- [ ] `/me` works with Bearer token
- [ ] Wrong password returns 401
- [ ] Duplicate email returns 400

**Next:** [07-PRODUCTS.md](./07-PRODUCTS.md)
