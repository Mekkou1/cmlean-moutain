# Migration to Supabase PostgreSQL

## Steps

- [x] Setup Supabase project and get PostgreSQL connection details.
- [x] Add Supabase credentials to backend environment variables.
- [x] Replace MySQL connection in iko-backend/models/db.js with PostgreSQL client.
- [x] Convert MySQL schema SQL (iko_bd .sql) to PostgreSQL compatible SQL.
- [x] Create new migration scripts for PostgreSQL.
- [x] Update iko-backend/migrate.js to run PostgreSQL migration scripts.
- [x] Export data from MySQL and import into Supabase PostgreSQL (data included in schema).
- [x] Test backend with Supabase PostgreSQL connection.
- [x] Update deployment environment variables and documentation.
- [x] Update all model files to use PostgreSQL syntax.
- [x] Test backend endpoints with Supabase PostgreSQL.
- [x] Verify frontend integration.
- [ ] Test all backend endpoints on production:
  - GET /api/categories
  - GET /api/products
  - GET /api/payment-methods
  - GET /api/users (requires auth)
  - POST /api/users/login
  - GET /api/cart (requires auth)
  - POST /api/orders (requires auth)
  - GET /api/orders (requires auth)
  - POST /api/payments (requires auth)
- [ ] Test frontend integration with deployed backend (login, products, cart, checkout).
