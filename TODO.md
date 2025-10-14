# TODO - Implémentation de la messagerie

## Analyse de l'existant
- **Frontend**: Formulaire de contact dans `ContactView.vue` avec champs nom, email, message (bouton "Envoyer" non fonctionnel)
- **Backend**: Structure MVC avec modèles, contrôleurs, routes pour users, products, orders, etc.
- **Base de données**: Tables users, products, orders, order_items, cart_items, payment_methods, payments

## Plan d'implémentation

### Backend
- [x] Créer table `messages` dans la base de données (SQL)
- [x] Créer modèle `messageModel.js` pour les opérations CRUD
- [x] Créer contrôleur `messageController.js` avec fonction `sendMessage`
- [x] Créer routes `messageRoutes.js` avec endpoint POST /messages
- [x] Intégrer les routes dans `server.js`

### Frontend
- [x] Modifier `ContactView.vue` pour gérer la soumission du formulaire
- [x] Ajouter logique de validation et envoi via API
- [x] Gérer les états de chargement et messages de succès/erreur
- [x] Mettre à jour `api.js` si nécessaire (pas requis, endpoint standard)

### Tests
- [ ] Tester l'envoi de message depuis le formulaire
- [ ] Vérifier la sauvegarde en base de données
- [ ] Tester la validation des champs
- [ ] Tester les messages d'erreur

## Structure de la table messages
```sql
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied'))
);
```

## Points d'attention
- Validation côté serveur des champs requis
- Protection contre les attaques XSS (sanitisation)
- Gestion des erreurs appropriée
- Messages de feedback utilisateur
- Possibilité d'ajouter une gestion admin pour lire/répondre aux messages (futur)
