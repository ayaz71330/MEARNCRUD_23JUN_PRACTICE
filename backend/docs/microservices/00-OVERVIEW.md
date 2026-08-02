# 00 — Node Microservices Overview

## What changed

Spring / Eureka microservices were **removed**.

Your backend will be **Node.js microservices**: many small Express apps instead of one big `src/` monolith.

## Architecture

```
React Frontend (:5173)
        │
        ▼
  API Gateway (:5000)     ← only public entry
        │
        ├──► auth-service      (:5001)
        ├──► user-service      (:5002)
        ├──► category-service  (:5003)
        ├──► product-service   (:5004)
        ├──► order-service     (:5005)
        ├──► review-service    (:5006)
        └──► coupon-service    (:5007)

              ▼
         MongoDB (shared DB or separate DBs — your choice)
```

## Folders (empty — you implement)

```
backend/services/
├── api-gateway/
├── auth-service/
├── user-service/
├── category-service/
├── product-service/
├── order-service/
├── review-service/
└── coupon-service/
```

Each service is its **own** Node project:

- own `package.json`
- own `src/` (or root `server.js`)
- own `.env`
- own port

## Rules

1. Frontend talks **only** to the API Gateway (`http://localhost:5000/api/...`).
2. Gateway forwards by path to the correct service.
3. Keep request/response shapes from [API_CONTRACT.md](../API_CONTRACT.md).
4. JWT secret must be the **same** across services that verify tokens.
5. Do not put all routes in one Express app.

## Two learning paths

| Path | When |
|------|------|
| **Microservices (this folder)** | Recommended — matches your goal |
| Monolith docs `docs/06–13` | Use as **logic reference** inside each service |

**Next:** [01-SERVICE-MAP.md](./01-SERVICE-MAP.md)
