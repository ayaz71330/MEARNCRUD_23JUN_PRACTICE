# ShopVerse Frontend

Complete React E-Commerce frontend. Runs fully on **mock data** — no backend required.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Demo Login

| Role | Email | Password |
|------|-------|----------|
| User | user@gmail.com | 123456 |
| Admin | admin@gmail.com | admin123 |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Stack

- React 19 + Vite
- Redux Toolkit + RTK Query
- React Router v7
- Material UI
- React Hook Form + Yup
- Framer Motion + Recharts

## Structure

```
src/
├── app/          # Redux store
├── api/          # RTK Query + Axios clients
├── components/   # Reusable UI
├── features/     # Redux slices
├── pages/        # Route pages
├── layouts/      # MainLayout, AdminLayout
├── routes/       # PrivateRoute, AdminRoute, AppRoutes
├── mocks/        # JSON mock data
└── services/     # mockApi.js
```

## Connecting to Real Backend

1. Implement backend APIs (see `../backend/docs/API_CONTRACT.md`)
2. Set `VITE_API_URL` in `.env` (see `.env.example`)
3. Switch RTK Query from `fakeBaseQuery` to Axios (see `../DEPLOYMENT.md`)

For full project docs, see the [root README](../README.md).
