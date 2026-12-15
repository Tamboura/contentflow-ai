# ContentFlow AI — première version

Cette version contient une interface responsive et un endpoint serveur pour connecter un fournisseur IA compatible avec l'API Chat Completions.

## Ce qui fonctionne
- Interface en français, adaptée aux téléphones.
- Mode de génération guidé et mode libre.
- Affichage et copie du résultat.
- Appel IA côté serveur : la clé secrète n'est pas exposée au navigateur.

## Ce qui n'est pas encore activé
Cette version est un MVP de démonstration. Les comptes utilisateurs, limites de quota réelles, historique sauvegardé, paiements récurrents, facturation et espace administrateur ne sont pas encore implémentés. Les offres affichées sont indicatives et ne déclenchent aucun paiement.

## Déploiement depuis Android
1. Téléchargez et décompressez le ZIP.
2. Créez un compte sur GitHub et créez un nouveau dépôt nommé `contentflow-ai`.
3. Depuis le navigateur Android, ouvrez le dépôt et utilisez **Add file → Upload files** pour envoyer les fichiers et dossiers du projet.
4. Créez un compte Vercel, choisissez **Add New → Project**, puis importez le dépôt GitHub.
5. Dans les paramètres du projet Vercel, ajoutez les variables d'environnement :
   - `AI_API_KEY` : votre clé secrète fournie par le fournisseur IA.
   - `AI_BASE_URL` : l'URL de base de l'API compatible Chat Completions (par exemple une URL se terminant par `/v1`).
   - `AI_MODEL` : l'identifiant exact du modèle autorisé par votre fournisseur.
6. Redéployez le projet après avoir ajouté les variables.

## Important
- Ne mettez jamais la clé API dans `app.js`, `index.html` ou un dépôt public.
- Vérifiez les tarifs, limites, conditions et moyens de paiement du fournisseur IA avant de vendre des abonnements.
- Avant une commercialisation, ajoutez authentification, protection anti-abus, quotas côté serveur, politique de confidentialité, conditions d'utilisation et système de paiement.
- Le endpoint doit être complété par une limitation de débit et un contrôle d'accès avant une ouverture publique à grande échelle.
