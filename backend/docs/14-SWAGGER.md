# 14 — Swagger (Optional)

Only after core routes work.

## Install

```bash
npm install swagger-jsdoc swagger-ui-express
```

## Create `src/docs/swagger.js`

1. Define OpenAPI 3 info (title ShopVerse API, version 1.0.0).
2. Servers: `http://localhost:5000/api`
3. Security scheme: Bearer JWT
4. Point `apis` to route files or a dedicated yaml/js annotations file
5. Export a function `setupSwagger(app)` that mounts:

```text
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs))
```

## Call from `app.js`

```text
setupSwagger(app);
```

Open: http://localhost:5000/api/docs

## Checklist

- [ ] Docs page loads
- [ ] You can “Authorize” with Bearer token and try endpoints

**Next:** [15-TESTING-CHECKLIST.md](./15-TESTING-CHECKLIST.md)
