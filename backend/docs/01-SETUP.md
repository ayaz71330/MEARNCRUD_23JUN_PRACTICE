# 01 — Setup

## Step 1 — Check Node version

```bash
node -v
```

Use **Node 18+**. If you are on Node 18, install **mongoose@8** (not 9).

## Step 2 — Enter backend folder

```bash
cd backend
```

## Step 3 — Initialize packages (if needed)

`package.json` already exists. Install dependencies:

```bash
npm install express mongoose@8 cors dotenv bcryptjs jsonwebtoken helmet morgan express-rate-limit
npm install -D nodemon
```

Optional (Swagger — Step 14):

```bash
npm install swagger-jsdoc swagger-ui-express
```

## Step 4 — Create `.env`

```bash
cp .env.example .env
```

Edit `.env`:

| Variable | Meaning | Example |
|----------|---------|---------|
| `PORT` | API port | `5000` |
| `NODE_ENV` | `development` / `production` | `development` |
| `MONGO_URI` | Mongo connection | `mongodb://127.0.0.1:27017/shopverse` or Atlas URI |
| `JWT_SECRET` | Long random secret | generate with `openssl rand -hex 32` |
| `JWT_EXPIRE` | Token lifetime | `7d` |
| `BCRYPT_SALT_ROUNDS` | Hash cost | `10` |
| `FRONTEND_URL` | CORS origin | `http://localhost:5173` |

**Never commit `.env`.** Keep `.env.example` without real secrets.

## Step 5 — Start MongoDB

**Local:**

```bash
# Ubuntu example
sudo systemctl start mongod
# or use Docker
docker run -d -p 27017:27017 --name mongo mongo:7
```

**Atlas:** create cluster → Database User → Network Access → copy connection string into `MONGO_URI`.

## Step 6 — Scripts in `package.json`

Ensure scripts exist:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

You cannot run the server until you create `src/server.js` (Step 13). That is expected.

## Checklist

- [ ] `npm install` completed without errors
- [ ] `.env` created and filled
- [ ] MongoDB reachable
- [ ] `mongoose` version is **8.x** if Node is 18

**Next:** [02-PROJECT-STRUCTURE.md](./02-PROJECT-STRUCTURE.md)
