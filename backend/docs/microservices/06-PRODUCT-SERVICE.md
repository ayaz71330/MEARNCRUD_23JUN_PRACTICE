# 06 — Product Service (`:5004`)

Folder: `backend/services/product-service/`  
Reference: [../07-PRODUCTS.md](../07-PRODUCTS.md)

## Endpoints

- `GET /api/products` (search, filters, pagination)
- `GET /api/products/featured`
- `GET /api/products/new-arrivals`
- `GET /api/products/best-sellers`
- `GET /api/products/:id`
- `POST|PUT|DELETE /api/products` — admin

## Cross-service note

`category` field stores Category `_id`.  
With shared DB you can `populate`.  
With DB-per-service: HTTP call to category-service or store denormalized `categoryName`.

## Checklist

- [ ] Filters + pagination match API_CONTRACT
- [ ] Special routes registered before `/:id`

**Next:** [07-ORDER-SERVICE.md](./07-ORDER-SERVICE.md)
