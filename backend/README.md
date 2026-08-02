# ShopVerse Backend — Node.js Microservices

No implementation code. Empty service folders + markdown guides.

## Start here (recommended)

**Divide the backend into Node microservices:**

1. [docs/microservices/00-OVERVIEW.md](docs/microservices/00-OVERVIEW.md)
2. [docs/microservices/IMPLEMENTATION-ROADMAP.md](docs/microservices/IMPLEMENTATION-ROADMAP.md)
3. [docs/API_CONTRACT.md](docs/API_CONTRACT.md) — request/response shapes

## Service folders

```
backend/services/
├── api-gateway/         # :5000 — only entry for frontend
├── auth-service/        # :5001
├── user-service/        # :5002
├── category-service/    # :5003
├── product-service/     # :5004
├── order-service/       # :5005
├── review-service/      # :5006
└── coupon-service/      # :5007
```

## Domain logic reference (reuse inside each service)

Older numbered docs describe **what** each domain must do (useful while coding a service):

| Doc | Use when building |
|-----|-------------------|
| [docs/04-MODELS.md](docs/04-MODELS.md) | Schemas |
| [docs/05-MIDDLEWARE.md](docs/05-MIDDLEWARE.md) | JWT / roles |
| [docs/06-AUTH.md](docs/06-AUTH.md) | auth-service |
| [docs/07-PRODUCTS.md](docs/07-PRODUCTS.md) | product-service |
| [docs/08-CATEGORIES.md](docs/08-CATEGORIES.md) | category-service |
| [docs/09-ORDERS.md](docs/09-ORDERS.md) | order-service |
| [docs/10-REVIEWS.md](docs/10-REVIEWS.md) | review-service |
| [docs/11-COUPONS.md](docs/11-COUPONS.md) | coupon-service |
| [docs/12-USERS.md](docs/12-USERS.md) | user-service |

`backend/src/` is legacy empty monolith layout — prefer `backend/services/<name>/`.

## Prerequisites

- Node.js 18+ (mongoose **8** if on Node 18)
- MongoDB local or Atlas

## Rule

Implement **one service at a time**, then wire the **API gateway**, then connect the frontend.
