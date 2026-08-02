# 02 — Project Structure

Folders under `src/` already exist. Create these files yourself as you go through later steps.

## Target Tree

```
backend/
├── .env
├── .env.example
├── package.json
├── README.md
├── docs/                    # these guides
└── src/
    ├── server.js            # Step 13 — listen + connect DB
    ├── app.js               # Step 13 — express app + mount routes
    ├── config/
    │   ├── env.js           # Step 03
    │   └── db.js            # Step 03
    ├── models/
    │   ├── User.js          # Step 04
    │   ├── Category.js
    │   ├── Product.js
    │   ├── Order.js
    │   ├── Review.js
    │   └── Coupon.js
    ├── middleware/
    │   ├── auth.js          # Step 05 — protect (JWT)
    │   ├── role.js          # Step 05 — authorize(...roles)
    │   ├── validation.js    # Step 05 — optional
    │   └── errorHandler.js  # Step 05
    ├── utils/
    │   ├── generateToken.js # Step 05/06
    │   ├── asyncHandler.js  # optional wrapper
    │   └── AppError.js      # optional custom error
    ├── validations/         # optional Joi / express-validator schemas
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── user.controller.js
    │   ├── product.controller.js
    │   ├── category.controller.js
    │   ├── order.controller.js
    │   ├── review.controller.js
    │   └── coupon.controller.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── user.routes.js
    │   ├── product.routes.js
    │   ├── category.routes.js
    │   ├── order.routes.js
    │   ├── review.routes.js
    │   └── coupon.routes.js
    ├── services/            # optional business logic layer
    └── docs/
        └── swagger.js       # Step 14
```

## Naming Rules

- Controllers export named async functions (`exports.login = ...`)
- Routes only wire HTTP method + path + middleware + controller
- Models export `mongoose.model(...)`
- No database logic inside route files

## Checklist

- [ ] You understand where each file will live
- [ ] You will not put secrets in source files

**Next:** [03-CONFIG.md](./03-CONFIG.md)
