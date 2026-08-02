# 01 — Service Map (Ports & Ownership)

## Ports

| Service | Folder | Port | Base path (via gateway) |
|---------|--------|------|-------------------------|
| API Gateway | `services/api-gateway` | `5000` | `/api/*` |
| Auth | `services/auth-service` | `5001` | `/api/auth` |
| Users | `services/user-service` | `5002` | `/api/users` |
| Categories | `services/category-service` | `5003` | `/api/categories` |
| Products | `services/product-service` | `5004` | `/api/products` |
| Orders | `services/order-service` | `5005` | `/api/orders` |
| Reviews | `services/review-service` | `5006` | `/api/reviews` |
| Coupons | `services/coupon-service` | `5007` | `/api/coupons` |

Gateway env example:

```env
PORT=5000
AUTH_SERVICE_URL=http://localhost:5001
USER_SERVICE_URL=http://localhost:5002
CATEGORY_SERVICE_URL=http://localhost:5003
PRODUCT_SERVICE_URL=http://localhost:5004
ORDER_SERVICE_URL=http://localhost:5005
REVIEW_SERVICE_URL=http://localhost:5006
COUPON_SERVICE_URL=http://localhost:5007
FRONTEND_URL=http://localhost:5173
```

## What each service owns

| Service | Models / data | Endpoints (see API_CONTRACT) |
|---------|---------------|------------------------------|
| auth-service | User (auth fields) | register, login, me, passwords |
| user-service | User profile, addresses | CRUD users / profile |
| category-service | Category | category CRUD |
| product-service | Product | product list/CRUD/featured… |
| order-service | Order | orders + status |
| review-service | Review | reviews |
| coupon-service | Coupon | coupons + validate |

## MongoDB strategy (pick one)

**A — Shared database (simpler for learning)**  
All services use same `MONGO_URI` / same DB name `shopverse`. Different collections.

**B — Database per service (more “real” microservices)**  
e.g. `shopverse_auth`, `shopverse_products`… Harder: you cannot join across DBs; use IDs + HTTP calls.

Start with **A**, then refine later if you want.

## Checklist

- [ ] You know each service’s port
- [ ] You know which API paths each service handles
- [ ] You chose shared DB or DB-per-service

**Next:** [02-SHARED-PATTERNS.md](./02-SHARED-PATTERNS.md)
