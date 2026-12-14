# MIARADIA — Site institutionnel

Site vitrine bilingue (français / anglais) de l’Association des Intellectuels MIARADIA, construit avec Next.js 16, React 19, Tailwind CSS 4 et next-intl.

## Démarrage

```bash
npm install
npm run dev
```

Le site est disponible sur `http://localhost:3000` et redirige vers `/fr/`.

## Scripts

```bash
npm run dev      # serveur de développement
npm run lint     # ESLint
npm run build    # build statique dans out/
npm run start    # serveur Next (build local)
```

Le projet est configuré en **export statique** (`output: 'export'`, `trailingSlash: true`) : le dossier `out/` peut être déposé tel quel sur un hébergement mutualisé.

## Structure

```text
app/[locale]/          # page unique FR / EN
components/layout/     # Navbar, Footer, sélecteur de langue du footer
components/sections/   # sections de la page d’accueil
components/ui/         # composants réutilisables
data/                  # projets, équipe, COFAV, chiffres de l’organisation
i18n/                  # configuration next-intl
messages/              # fr.json, en.json
public/                # images et logos
```

## Modifier le contenu

- **Textes** : `messages/fr.json` et `messages/en.json`. Les deux fichiers doivent conserver les mêmes clés.
- **Photos** : voir `PHOTOS.md` pour la liste des fichiers attendus dans `public/images/`.
- **Projets** : `data/projects/index.ts`. Les fiches sont associées aux textes `Projects.items.<id>` dans les fichiers de messages.
- **Équipe** : `data/team/index.ts` + `Team.members.<id>` dans les messages.
- **Chiffres de l’organisation** : `data/organization.ts`.
- **COFAV** : `data/cofavAction.ts` et `data/grants/cofav.ts`.

### Photos

Les emplacements sont déjà câblés vers `public/images/`. Si un fichier est absent, un visuel de secours (dégradé vert) ou les initiales s’affichent à la place. La liste complète des fichiers, sujets et dimensions est dans `PHOTOS.md`.

### Montants financiers

**Aucun montant financier ne doit être affiché publiquement.** Les montants ont été retirés des données, des composants et des traductions. Pour ajouter un projet, ne pas réintroduire de champ `amount` ni de libellé `MGA` / `Ar` dans l’interface publique.

## Sections désactivées

Les sections suivantes sont conservées dans le code mais ne sont plus rendues, en attendant des contenus validés :

- `ExpertNetworkSection` : profils d’experts et statistiques non validés.
- `FieldGallerySection` : images de galerie manquantes.
- `CofavGrantSection` : remplacée par `CofavActionsSection`.
- `ProjectsSection` / `ProjectTimeline` : remplacées par la chronologie interactive.

## Déploiement

1. `npm run build`
2. Déposer le contenu de `out/` à la racine du site, ou laisser Vercel déployer depuis `main`.
3. `vercel.json` gère la redirection `301` de `/` vers `/fr/` et les en-têtes de sécurité de base.

## Points restant à finaliser

- URL canonique, hreflang, `sitemap.xml`, `robots.txt`, image Open Graph.
- Page 404 localisée.
- Vraies photos de galerie et logos partenaires.
- Pages légales (confidentialité, mentions légales).
- Compression des images et nettoyage des anciens assets FARAFATSI.
