# Environment Variables Setup for Deployment

## Local Development (.env file in iko-backend/)
For local development, create or update the .env file with:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_local_mysql_password
DB_NAME=iko_bd
DB_PORT=3306
CORS_ORIGIN=http://localhost:5173
PORT=3000
```

## Backend (Render)
Set the following environment variables in your Render service:

- `DB_HOST`: Railway database host (e.g., `mysql.railway.internal`)
- `DB_USER`: Railway database user (e.g., `root`)
- `DB_PASSWORD`: Railway database password
- `DB_NAME`: Railway database name (e.g., `railway`)
- `DB_PORT`: Railway database port (e.g., `3306`)
- `CORS_ORIGIN`: Frontend URL on Netlify (e.g., `https://your-netlify-site.netlify.app`)
- `PORT`: Port for the server (Render sets this automatically, but can override if needed)

## Database (Railway)
1. Create a MySQL database on Railway.
2. Get the connection details from Railway dashboard.
3. Use these details to set the DB_* variables in Render.

## Frontend (Netlify)
Set the following environment variables in your Netlify site settings:

- `VITE_API_URL`: Backend API URL on Render (e.g., `https://your-render-app.onrender.com/api`)
- `VITE_SOCKET_URL`: Backend socket URL on Render (e.g., `https://your-render-app.onrender.com`)

## Migration
To migrate the database:
1. Set the DB_* environment variables locally or in Render.
2. Run `node migrate.js` in the backend directory to execute SQL migrations.

## Notes
- Ensure CORS_ORIGIN matches your Netlify site URL exactly.
- For production, remove any localhost fallbacks in code.
- Test the deployments after setting environment variables.
