# ShopVerse - MERN E-Commerce Platform

**Frontend:** fully implemented (mock data)  
**Backend:** Node.js **microservices** — empty folders + MD guides (you implement)

## Quick Start — Frontend Only

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

| Role | Email | Password |
|------|-------|----------|
| User | user@gmail.com | 123456 |
| Admin | admin@gmail.com | admin123 |

## Backend — Node.js Microservices (recommended)

Spring/Eureka approach was removed. Split the API into Express services + gateway.

1. Open [backend/README.md](backend/README.md)
2. Follow [backend/docs/microservices/00-OVERVIEW.md](backend/docs/microservices/00-OVERVIEW.md)
3. Checklist: [backend/docs/microservices/IMPLEMENTATION-ROADMAP.md](backend/docs/microservices/IMPLEMENTATION-ROADMAP.md)
4. Contracts: [backend/docs/API_CONTRACT.md](backend/docs/API_CONTRACT.md)

```
backend/services/
├── api-gateway/        (:5000)  ← frontend talks here
├── auth-service/       (:5001)
├── user-service/       (:5002)
├── category-service/   (:5003)
├── product-service/    (:5004)
├── order-service/      (:5005)
├── review-service/     (:5006)
└── coupon-service/     (:5007)
```

Domain logic helpers (per feature): `backend/docs/06-AUTH.md` … `12-USERS.md`

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, Redux Toolkit, RTK Query, MUI |
| Backend (you build) | Node.js, Express microservices, MongoDB, JWT, API Gateway |

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) after services work.

## License

ISC
