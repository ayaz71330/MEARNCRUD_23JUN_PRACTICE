# 15 — Testing Checklist

Use Postman, Thunder Client, or `curl`. Base URL: `http://localhost:5000/api`

Compare every response to [API_CONTRACT.md](./API_CONTRACT.md).

---

## Auth

- [ ] `POST /auth/register` with new email → 201 + token
- [ ] `POST /auth/register` duplicate email → 400
- [ ] `POST /auth/login` correct → 200 + token
- [ ] `POST /auth/login` wrong password → 401
- [ ] `GET /auth/me` with Bearer → 200 user
- [ ] `GET /auth/me` without token → 401
- [ ] `PUT /auth/change-password` works

Save tokens:

- `USER_TOKEN`
- `ADMIN_TOKEN` (create an admin by temporarily seeding DB or updating role in MongoDB Compass / mongosh)

```js
// mongosh example
db.users.updateOne({ email: "you@mail.com" }, { $set: { role: "admin" } })
```

---

## Categories

- [ ] Admin create category
- [ ] Public list categories
- [ ] Admin update / delete

---

## Products

- [ ] Admin create product
- [ ] Public list with `?page=1&limit=8`
- [ ] Search / category / sort filters
- [ ] `/products/featured`, `/new-arrivals`, `/best-sellers`
- [ ] Get by id/slug
- [ ] User cannot create product (403)

---

## Orders

- [ ] User creates order
- [ ] User lists only own orders
- [ ] Admin lists all
- [ ] Admin patches status

---

## Reviews

- [ ] User posts review
- [ ] Public get by product
- [ ] Second review same user/product fails
- [ ] Admin deletes review

---

## Coupons

- [ ] Admin creates `WELCOME10`
- [ ] User validates with enough order amount
- [ ] Expired / low amount fails

---

## Users

- [ ] Admin `GET /users`
- [ ] User updates own profile
- [ ] User cannot delete others

---

## Done when

All boxes above are checked and shapes match API_CONTRACT.

**Next:** [16-CONNECT-FRONTEND.md](./16-CONNECT-FRONTEND.md)
