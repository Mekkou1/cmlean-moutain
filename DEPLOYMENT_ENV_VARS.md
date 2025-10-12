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
Set the following environment variables in your Render service (using Supabase PostgreSQL credentials):

- `DB_HOST`: `db.zdidntsvvazrfydcjfxy.supabase.co`
- `DB_USER`: `postgres`
- `DB_PASSWORD`: `iko_bd2025@@`
- `DB_NAME`: `postgres`
- `DB_PORT`: `5432`
- `CORS_ORIGIN`: Frontend URL on Netlify (e.g., `https://jusiko.netlify.app`)
- `PORT`: Port for the server (Render sets this automatically, but can override if needed)
- `JWT_SECRET`: Une clé secrète pour JWT (e.g., `iko_super_secret_key_2025`)
- `SUPABASE_URL`: Supabase project URL (e.g., `https://zdidntsvvazrfydcjfxy.supabase.co`)
- `SUPABASE_SERVICE_ROLE_KEY`: Service role key from Supabase dashboard (under Settings > API)

## Database (Supabase)
1. Create a PostgreSQL database on Supabase.
2. Get the connection details from Supabase dashboard.
3. Use these details to set the DB_* variables in Render.
4. Run migration on Render shell: `npm run migrate` after deployment.

## Frontend (Netlify)
Set the following environment variables in your Netlify site settings:

- `VITE_API_URL`: Backend API URL on Render (e.g., `https://your-render-app.onrender.com/api`)
- `VITE_SOCKET_URL`: Backend socket URL on Render (e.g., `https://your-render-app.onrender.com`)

### Configuration Fichiers
- **netlify.toml** : Configuré avec build command `npm run build`, publish `dist`, redirects pour SPA, Node version 20.
- **_redirects** : Dans `public/`, pour routing SPA.
- **PWA** : Manifest et service worker configurés.

### Étapes de Déploiement

1. **Créer un Compte Netlify** : Allez sur [netlify.com](https://netlify.com) et connectez-vous.

2. **Connecter le Repository** : Liez votre repo GitHub avec le code iko-frontend.

3. **Déployer le Site** :
   - Cliquez "Add new site" > "Import an existing project"
   - Sélectionnez le repo et la branche (main)
   - Les paramètres de build sont automatiquement lus depuis `netlify.toml` :
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Cliquez "Deploy site"

4. **Variables d'Environnement** (dans Netlify dashboard > Site settings > Environment variables) :
   - `VITE_API_URL` : URL de votre backend Render + /api (ex: https://iko-backend.onrender.com/api)
   - `VITE_SOCKET_URL` : URL de votre backend Render (ex: https://iko-backend.onrender.com)

5. **Mettre à Jour CORS Backend** :
   - Dans Render, mettez `CORS_ORIGIN` à l'URL Netlify (ex: https://iko-frontend.netlify.app)
   - Redéployez le backend si nécessaire.

6. **Redéployer Frontend** : Après avoir défini les env vars, déclenchez un nouveau déploiement dans Netlify.

### Problèmes Courants et Solutions
- **Build échoue** : Vérifiez les logs, assurez-vous que Node 20+ est utilisé.
- **Routing SPA ne fonctionne pas** : Le `netlify.toml` gère les redirects.
- **API calls échouent** : Vérifiez que `VITE_API_URL` est défini correctement.
- **Images ne chargent pas** : Assuré que les URLs d'images utilisent l'URL de base dynamique.
- **PWA ne s'installe pas** : Manifest et sw.js sont dans `public/`.

## Migration
To migrate the database:
1. Set the DB_* environment variables locally or in Render.
2. Run `node migrate.js` in the backend directory to execute SQL migrations.

### Migration sur Render (après déploiement)
Puisque Render ne migre pas automatiquement lors du build :
1. Déployez le backend sur Render avec les variables d'environnement DB_* définies.
2. Une fois déployé, allez dane  bord Render > votre service backend > onglet "Shell".
3. Dans le shell, exécutez : `npm run migrate`
4. Vérifiez les logs pour confirmer la création des tables.

## Notes
- Ensure CORS_ORIGIN matches your Netlify site URL exactly.
- For production, remove any localhost fallbacks in code.
- Test the deployments after setting environment variables.
