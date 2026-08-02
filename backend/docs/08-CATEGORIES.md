# 08 — Categories Module

Files:

- `src/controllers/category.controller.js`
- `src/routes/category.routes.js`

Mount: `app.use('/api/categories', categoryRoutes)`

---

## Routes

| Method | Path | Auth |
|--------|------|------|
| GET | `/` | public |
| POST | `/` | protect + admin |
| PUT | `/:id` | protect + admin |
| DELETE | `/:id` | protect + admin |

---

## Implementation notes

### `getCategories`

- Return all active categories.
- Optional: add `productCount` using `Product.countDocuments({ category: cat._id })` or aggregation.

### `createCategory`

- Body: `name`, `image`, `description` (optional).
- Generate `slug` from name.
- Reject duplicate name/slug.

### `updateCategory` / `deleteCategory`

- Find by id; 404 if missing.
- On delete: decide whether to block if products still reference the category (recommended) or cascade.

---

## Checklist

- [ ] Public GET works
- [ ] Admin can create/update/delete
- [ ] User role gets 403 on write routes

**Next:** [09-ORDERS.md](./09-ORDERS.md)
