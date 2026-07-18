# Brevo — Configuration newsletter + email de bienvenue

## 1. Créer le compte et la liste

1. Crée un compte sur [brevo.com](https://www.brevo.com) (gratuit jusqu'à 300 emails/jour).
2. Menu **Contacts → Listes** → crée une liste, ex. `Mboko Sound — Site`. Note son **ID** (le nombre affiché à côté du nom).

## 2. Brancher le site

1. Menu **Profil (en haut à droite) → SMTP et API → Clés API** → « Générer une nouvelle clé API ».
2. À la racine du projet, copie `.env.example` en `.env.local` et remplis :
   ```
   BREVO_API_KEY=xkeysib-...
   BREVO_LIST_ID=2
   ```
3. Sur Vercel (production) : **Settings → Environment Variables** → ajoute les deux mêmes variables, puis redéploie.
4. Teste : le formulaire « Rejoindre » du site doit afficher « Bienvenue dans le mouvement 🌍 » et le contact doit apparaître dans la liste Brevo.

## 3. Email de bienvenue automatique

1. Menu **Campagnes → Templates** → « Nouveau template » → onglet **Code ton propre HTML** → colle le contenu de `docs/brevo-welcome-email.html`.
   - **Objet** : `Bienvenue dans le mouvement 🌍`
   - **Préheader** : `Tu fais maintenant partie du Mboko Sound. Voici par où commencer.`
   - **Nom d'expéditeur** : `John Solo` — **Email** : une adresse de ton domaine de préférence (ex. `hello@mbokosound.com`) pour la délivrabilité.
2. Menu **Automatisations → Créer une automatisation** → modèle **« Message de bienvenue »**.
3. Déclencheur : **Un contact est ajouté à la liste** → choisis `Mboko Sound — Site`.
4. Action : **Envoyer un email** → sélectionne le template de bienvenue.
5. Active l'automatisation.

## 3 bis. Séquence de 3 emails (automatisation)

Objectif : transformer un inscrit en acheteur. Dans **Automatisations**, ajoute des étapes « Attendre » entre les envois :

| Quand | Template | But |
|-------|----------|-----|
| J+0 (inscription) | `brevo-welcome-email.html` | Souhaiter la bienvenue, faire écouter |
| J+3 | `brevo-email-2-histoire.html` | Raconter l'histoire de John (créer le lien) |
| J+7 | `brevo-email-3-cd.html` | Proposer le CD dédicacé (la vente) |

Construction : **Automatisations → ton scénario → Ajouter une étape → « Délai » (3 jours) → « Envoyer un email »**, et répète pour J+7.

> ⚠️ Dans `brevo-email-3-cd.html`, le bouton « Commander » pointe pour l'instant vers `/fr/shop`. Remplace l'URL par ton **Stripe Payment Link** du CD (voir ci-dessous) une fois créé.

## 4. Recommandé (délivrabilité)

- Dans **Expéditeurs, domaines et IP dédiées → Domaines** : authentifie ton domaine `mbokosound.com` (ajout de 3 enregistrements DNS chez ton registrar). Sans ça, les emails partent en `@gmail.com` via Brevo et finissent plus souvent en spam.

## Notes techniques

- L'attribut `LOCALE` (fr/en) et `SOURCE` (site) sont envoyés avec chaque contact — tu peux segmenter plus tard (ex. version EN de l'email).
- Le lien de désinscription `{{ unsubscribe }}` dans le template est automatiquement remplacé par Brevo.
- Le CTA du template pointe vers le clip **Bôtcho** ; pense à le mettre à jour lors des prochaines sorties (ou crée un template v2).
