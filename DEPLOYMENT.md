# Deployment Guide

## Frontend Deployment

### Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set root directory to `frontend`
4. Build settings (auto-detected):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Environment variables:
   - `VITE_API_URL` = your backend URL (e.g. `https://shopverse-api.onrender.com/api`)
6. Deploy

`vercel.json` is included for SPA routing.

### Netlify

1. Push code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Settings:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. Environment variables: same as Vercel
5. `_redirects` file included in `public/` for SPA routing

---

## Backend Deployment

### Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Connect GitHub repo
3. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Environment variables (from `.env.example`):
   ```
   NODE_ENV=production
   PORT=5000
   MONGO_URI=mongodb+srv://...
   JWT_SECRET=your_production_secret
   JWT_EXPIRE=7d
   FRONTEND_URL=https://your-frontend.vercel.app
   ```
5. Deploy

### Railway

1. Create project on [Railway](https://railway.app)
2. Add GitHub repo, set root to `backend`
3. Add environment variables (same as Render)
4. Railway auto-detects Node.js and runs `npm start`

---

## MongoDB Atlas

1. Create cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create database user
3. Whitelist IP: `0.0.0.0/0` (or specific IPs for production)
4. Copy connection string to `MONGO_URI`
5. Replace `<username>`, `<password>`, and database name

---

## Post-Deployment Checklist

- [ ] Frontend `VITE_API_URL` points to deployed backend
- [ ] Backend `FRONTEND_URL` matches deployed frontend (CORS)
- [ ] MongoDB Atlas connection working
- [ ] JWT_SECRET is strong and unique in production
- [ ] Swagger docs accessible at `/api/docs`
- [ ] Health check: `GET /api/health`

---

## Local Development

```bash
# Frontend (runs with mock data - no backend needed)
cd frontend && npm install && npm run dev

# Backend (skeleton - returns 501 until implemented)
cd backend && cp .env.example .env && npm install && npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000  
API Docs: http://localhost:5000/api/docs

---

## Connecting Frontend to Real Backend

When backend APIs are implemented:

1. Update `frontend/src/api/apiSlice.js` to use `axiosBaseQuery` instead of `fakeBaseQuery`
2. Set `VITE_API_URL` to backend URL
3. Remove or disable mock API in `frontend/src/services/mockApi.js`

Example axios base query for RTK Query:

```javascript
import axios from './axios';

const axiosBaseQuery = () => async ({ url, method, data, params }) => {
  try {
    const result = await axios({ url, method, data, params });
    return { data: result.data };
  } catch (error) {
    return { error: error.response?.data || error.message };
  }
};
```
