# 07 — Products Module

Files:

- `src/controllers/product.controller.js`
- `src/routes/product.routes.js`

Mount: `app.use('/api/products', productRoutes)`

---

## Routes

| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | `/` | public | list + query filters |
| GET | `/featured` | public | `featured: true` |
| GET | `/new-arrivals` | public | `newArrival: true` |
| GET | `/best-sellers` | public | `bestSeller: true` |
| GET | `/:id` | public | by Mongo `_id` **or** slug |
| POST | `/` | protect + admin | create |
| PUT | `/:id` | protect + admin | update |
| DELETE | `/:id` | protect + admin | delete |

**Important:** define `/featured`, `/new-arrivals`, `/best-sellers` **before** `/:id` or Express will treat them as ids.

---

## `getProducts` query params

Support (match frontend):

- `search` — regex on name/description/tags
- `category` — category id
- `minPrice`, `maxPrice`
- `sort` — `newest` | `price-asc` | `price-desc` | `rating` | `popular`
- `page`, `limit`

Response shape:

```json
{
  "success": true,
  "data": [],
  "total": 0,
  "totalPages": 0,
  "currentPage": 1
}
```

Steps:

1. Build Mongo filter object from query.
2. Count documents with filter.
3. Sort + skip/limit.
4. Optionally `.populate('category', 'name slug')`.

---

## Create / Update

- Generate `slug` from name: lowercase, spaces → `-`, strip special chars.
- Validate required fields.
- Admin only.

---

## Checklist

- [ ] Pagination works
- [ ] Filters + sort work
- [ ] Featured / new / best seller endpoints return correct subsets
- [ ] Non-admin cannot POST/PUT/DELETE

**Next:** [08-CATEGORIES.md](./08-CATEGORIES.md)
