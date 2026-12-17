# JOUINI AI — démarrage du prototype connecté

## Ce qui fonctionne
- Interface française responsive.
- Envoi des messages à un backend Node.js.
- Réponses réelles via l'API Groq, si une clé API est configurée.
- Clé API conservée côté serveur (jamais dans le navigateur).
- Limitation basique du nombre de requêtes.

## Lancer sur votre ordinateur
1. Installer Node.js 20 ou une version récente.
2. Copier `.env.example` vers `.env`.
3. Ajouter votre clé API Groq dans `.env` (ne la partagez avec personne).
4. Dans le dossier du projet, lancer `npm install`, puis `npm start`.
5. Ouvrir `http://localhost:3000`.

## Publier
Déployer ce dossier sur un hébergeur Node.js (par exemple Render).
Ajouter `GROQ_API_KEY` et `GROQ_MODEL` dans les variables d'environnement du service.
Ne jamais téléverser le fichier `.env` et ne jamais mettre la clé dans le code frontend.

## Important
Ce starter ne contient PAS encore de comptes utilisateurs, de base de données,
d'abonnements payants ni de paiement bancaire. Le tarif Premium de 15 DT est
uniquement une maquette d'interface jusqu'à l'intégration d'un prestataire
de paiement compatible avec une activité en Tunisie et la vérification légale.
