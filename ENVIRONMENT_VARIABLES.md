# Environment Variables for Deployment

## For Render (Backend)

Set the following environment variables in your Render service settings:

```
DATABASE_URL=postgresql://postgres:iko_bd2025%40%40@db.zdidntsvvazrfydcjfxy.supabase.co:5432/postgres
JWT_SECRET=your-jwt-secret
SUPABASE_URL=https://zdidntsvvazrfydcjfxy.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

- `DATABASE_URL` is the full PostgreSQL connection string from your Supabase dashboard (under Settings > Database > Connection string).
- `JWT_SECRET` is your secret key for JWT authentication.
- `SUPABASE_URL` is the Supabase project URL from your Supabase dashboard (under Settings > API).
- `SUPABASE_SERVICE_ROLE_KEY` is the service_role key from your Supabase dashboard (under Settings > API > service_role secret).

Alternatively, if using separate variables:

```
DB_HOST=db.zdidntsvvazrfydcjfxy.supabase.co
DB_USER=postgres
DB_PASSWORD=iko_bd2025@@
DB_NAME=postgres
DB_PORT=5432
JWT_SECRET=your-jwt-secret
SUPABASE_URL=https://zdidntsvvazrfydcjfxy.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

---

## For Netlify (Frontend)

Set the following environment variable in your Netlify site settings:

```
VITE_API_URL=https://iko-backend.onrender.com/api
```

- `VITE_API_URL` should point to your deployed backend API URL.

---

## Notes

- Make sure to restart/redeploy your Render backend service after updating environment variables.
- Make sure to redeploy your Netlify frontend after updating environment variables.
- Keep your secrets secure and do not commit them to version control.
