# 03 — Config (`env.js` + `db.js`)

## File 1 — `src/config/env.js`

### What to do

1. Call `require('dotenv').config()` so `.env` loads.
2. Export an object with typed values from `process.env`:
   - `port` (number, default `5000`)
   - `nodeEnv`
   - `mongoUri`
   - `jwtSecret`
   - `jwtExpire`
   - `bcryptSaltRounds` (number)
   - `frontendUrl`

### Tips

- Use `parseInt` for numbers.
- Fail early in production if `JWT_SECRET` or `MONGO_URI` is missing (optional but good).

### Checklist

- [ ] `require('../config/env')` returns real values from your `.env`

---

## File 2 — `src/config/db.js`

### What to do

1. Import `mongoose` and `mongoUri` from `env.js`.
2. Export async function `connectDB`:
   - `await mongoose.connect(mongoUri)`
   - log success host name
   - on failure: log error; exit process in production

### Tips

- Do **not** start listening for HTTP until DB connect is attempted (call from `server.js`).
- For local skeleton testing, you may allow server to start even if DB fails in development — but prefer failing loudly so you notice wrong URI.

### Checklist

- [ ] With correct `MONGO_URI`, connection succeeds
- [ ] Wrong URI shows a clear error

**Next:** [04-MODELS.md](./04-MODELS.md)
