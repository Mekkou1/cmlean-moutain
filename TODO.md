# Deployment Readiness Tasks

## Backend (Render)
- [x] Update iko-backend/models/db.js: Replace hardcoded DB credentials with environment variables
- [x] Update iko-backend/server.js: Ensure CORS origin uses environment variable for production
- [x] Verify iko-backend/migrate.js for Railway DB migration

## Frontend (Netlify)
- [x] Update iko-frontend/src/stores/user.js: Replace hardcoded socket URL with environment variable
- [x] Confirm VITE_API_URL usage in iko-frontend/src/services/api.js
- [x] Verify _redirects for SPA routing

## Environment Variables Setup
- [x] Provide instructions for setting env vars on Render, Railway, Netlify
