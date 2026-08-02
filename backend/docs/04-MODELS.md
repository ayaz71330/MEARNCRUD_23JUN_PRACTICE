# 04 — Models (Mongoose Schemas)

Create one file per model under `src/models/`. Use `{ timestamps: true }` on all main models.

Match fields to [API_CONTRACT.md](./API_CONTRACT.md).

---

## 1. `User.js`

**Fields to include:**

| Field | Type | Notes |
|-------|------|-------|
| name | String | required, trim |
| email | String | required, unique, lowercase |
| password | String | required, minlength 6, `select: false` |
| role | String | enum `user` \| `admin`, default `user` |
| phone | String | optional |
| avatar | String | optional |
| addresses | [subdoc] | label, street, city, state, zipCode, country, isDefault |
| isActive | Boolean | default true |
| resetPasswordToken | String | optional |
| resetPasswordExpire | Date | optional |

**Your tasks:**

- [ ] Define address sub-schema
- [ ] Export `mongoose.model('User', userSchema)`
- [ ] Never return password in API responses (`select: false` + omit in JSON)

---

## 2. `Category.js`

| Field | Type | Notes |
|-------|------|-------|
| name | String | required, unique, trim |
| slug | String | required, unique, lowercase |
| image | String | optional |
| description | String | optional |
| isActive | Boolean | default true |

- [ ] Create slug from name in controller (or pre-save hook)

---

## 3. `Product.js`

| Field | Type | Notes |
|-------|------|-------|
| name | String | required |
| slug | String | required, unique |
| description | String | required |
| price | Number | required, min 0 |
| comparePrice | Number | default 0 |
| category | ObjectId | ref `Category`, required |
| images | [String] | |
| stock | Number | required, min 0 |
| rating | Number | default 0, 0–5 |
| reviewCount | Number | default 0 |
| featured | Boolean | default false |
| newArrival | Boolean | default false |
| bestSeller | Boolean | default false |
| tags | [String] | |
| isActive | Boolean | default true |

- [ ] Index `slug` and maybe `category` for faster queries

---

## 4. `Order.js`

**Item subdoc:** product (ObjectId ref Product), name, price, quantity, image  

**Order fields:**

| Field | Notes |
|-------|-------|
| user | ObjectId ref User, required |
| orderNumber | String, unique |
| items | [item subdoc] |
| subtotal, shipping, tax, discount, total | Numbers |
| status | enum: pending, processing, shipped, delivered, cancelled |
| paymentMethod | credit_card \| paypal \| cod |
| paymentStatus | pending \| paid \| failed \| refunded |
| shippingAddress | street, city, state, zipCode, country |
| coupon | ObjectId ref Coupon, optional |
| notes | String optional |

- [ ] Generate `orderNumber` in controller (e.g. `ORD-YYYY-###`)

---

## 5. `Review.js`

| Field | Notes |
|-------|-------|
| product | ObjectId ref Product |
| user | ObjectId ref User |
| rating | 1–5 required |
| title | String required |
| comment | String required |
| isApproved | Boolean default true |

- [ ] Unique compound index `{ product: 1, user: 1 }` (one review per user per product)

---

## 6. `Coupon.js`

| Field | Notes |
|-------|-------|
| code | String unique uppercase |
| discountType | percentage \| fixed |
| discountValue | Number |
| minOrderAmount | Number |
| maxDiscount | Number |
| usageLimit | Number |
| usedCount | Number default 0 |
| expiresAt | Date |
| isActive | Boolean |

---

## Checklist

- [ ] All 6 model files export correctly
- [ ] You can `require` each model without crash (after mongoose connect)

**Next:** [05-MIDDLEWARE.md](./05-MIDDLEWARE.md)
