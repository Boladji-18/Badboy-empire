# ꧁•⊙ BAD BOY ⊙•꧂ — Empire Check Ban

« Dans l'Empire, on ne meurt pas. On règne. »
Owner : **Ghost** · Dev : **spider**

## Déployer sur Netlify
1. Va sur https://app.netlify.com → *Add new site* → *Deploy manually*.
2. Glisse le dossier `badboy-empire` entier (ou le .zip). C'est en ligne.
   (Pour la fonction de vérification, préfère un dépôt GitHub relié à Netlify ou `netlify deploy --prod` avec Netlify CLI : le glisser-déposer ne déploie pas toujours les fonctions.)

## À personnaliser
Dans `script.js`, en haut :
- `ghostWhatsApp` : le numéro de Ghost, format international sans `+` (ex : `22997000000`).

## Brancher la vraie vérification
Un site statique ne peut pas interroger WhatsApp tout seul : il faut un serveur Node avec une session
WhatsApp connectée (Baileys). La fonction `netlify/functions/check.js` relaie la demande vers ce serveur.

Dans Netlify → *Site configuration* → *Environment variables* :
- `BAN_API_URL` = l'URL de ton serveur (ex : `https://ton-serveur.com/check`)
- `BAN_API_KEY` = (optionnel) une clé envoyée en `Authorization: Bearer …`

Ton serveur reçoit `POST { "number": "22997000000" }` et doit répondre :
```json
{ "status": "alive" }   // ou "banned" ou "unknown"
```
Optionnel, pour les stats de tout l'Empire : `"global": { "total": 1200, "alive": 900, "banned": 300 }`.

Tant que `BAN_API_URL` n'est pas défini, chaque vérification affiche **🟡 L'EMPIRE HÉSITE** :
le site n'invente jamais de verdict.

## Ce qui est inclus
- Vérification d'un numéro ou de plusieurs à la suite, sans limite, sans compte, sans OTP
- Tous les pays avec recherche par nom ou indicatif
- Messages Empire exacts (Vivant / Tombé / Hésite)
- Copier le résultat, Partager sur WhatsApp, Rejoindre l'Empire, Demander le retour (support officiel WhatsApp)
- Stats en direct Vivants vs Tombés, Derniers Jugements masqués (229****123), export CSV
- Sections : Pourquoi on tombe, 5 règles de l'Empire, FAQ, contact Ghost
- Animations : fumée, glitch, sang qui coule (Tombé), couronne dorée (Vivant)
- Historique illimité dans le localStorage, mode sombre uniquement, responsive mobile
