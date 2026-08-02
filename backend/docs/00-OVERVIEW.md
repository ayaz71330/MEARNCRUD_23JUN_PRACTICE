# 00 — Overview & Architecture

> **Preferred architecture:** Node.js microservices.  
> Start at [microservices/00-OVERVIEW.md](./microservices/00-OVERVIEW.md).  
> This file is domain/stack background; do not build one single Express app unless you choose a monolith for practice.

## Goal

Build a REST API for **ShopVerse** that the React frontend can call instead of mock data — split across **Node/Express microservices** + **API gateway**.

## Stack You Will Use

| Piece | Package / Tool |
|-------|----------------|
| Runtime | Node.js 18+ |
| Framework | Express (one app per service) |
| Gateway | Express + `http-proxy-middleware` |
| Database | MongoDB |
| ODM | Mongoose **8.x** (works on Node 18; avoid mongoose 9 on Node 18) |
| Auth | JWT (`jsonwebtoken`) + password hash (`bcryptjs`) |
| Security | `helmet`, `cors`, `express-rate-limit` |
| Config | `dotenv` |

## High-Level Flow (microservices)

```
Client (React)
    ↓
API Gateway (:5000)
    ↓
auth / user / category / product / order / review / coupon services
    ↓
MongoDB
```

## Modules to Implement

1. **Auth** — register, login, me, change/forgot/reset password  
2. **Users** — profile update, admin list/delete  
3. **Categories** — list + admin CRUD  
4. **Products** — list/filter, detail, featured/new/bestsellers, admin CRUD  
5. **Orders** — create, list (own / all), update status (admin)  
6. **Reviews** — by product, create, admin delete  
7. **Coupons** — validate, admin CRUD  

Cart & wishlist stay on the frontend (localStorage/Redux) unless you add optional sync APIs later.

## Response Convention

Always return JSON like:

```json
{ "success": true, "data": {}, "message": "optional" }
```

On error:

```json
{ "success": false, "message": "What went wrong" }
```

Use HTTP status codes: `200`, `201`, `400`, `401`, `403`, `404`, `500`.

Full request/response examples: [API_CONTRACT.md](./API_CONTRACT.md)

## Suggested Implementation Order

```
Setup → Config → Models → Middleware → Auth → Categories → Products
→ Users → Orders → Reviews → Coupons → App/Server → Test → Connect Frontend
```

## Definition of Done (whole backend)

- [ ] Server starts with `npm run dev`
- [ ] MongoDB connects without crash
- [ ] All routes in API_CONTRACT work in Postman/Thunder Client
- [ ] Protected routes reject missing/invalid JWT
- [ ] Admin-only routes reject normal users
- [ ] Frontend can log in against real API (Step 16)

**Next:** [01-SETUP.md](./01-SETUP.md)
