# Deployment Guide

Deploy **after** Node microservices work locally (see `backend/docs/microservices/`).

## Frontend — Vercel / Netlify

- Base: `frontend`
- Build: `npm run build` → `dist`
- Env: `VITE_API_URL=https://your-gateway-url/api`

## Backend microservices

Deploy **each** service in `backend/services/*` as its own Node process (Render/Railway/Fly/Docker).

Typical production layout:

| Process | Env highlights |
|---------|----------------|
| api-gateway | All `*_SERVICE_URL` → internal URLs; `FRONTEND_URL` |
| auth-service … coupon-service | `PORT`, `MONGO_URI`, **same** `JWT_SECRET` |

### Options

1. **Multiple Render/Railway services** — one per folder  
2. **Docker Compose** — one container per service + Mongo  
3. **Single VM** — PM2 runs all processes

Gateway must be the only public URL the browser calls.

## MongoDB Atlas

Set the same (or per-service) `MONGO_URI` on each service.

## Checklist

- [ ] Gateway public URL works
- [ ] Internal service URLs reachable from gateway
- [ ] CORS `FRONTEND_URL` correct
- [ ] Shared `JWT_SECRET`
- [ ] Frontend `VITE_API_URL` points at gateway
