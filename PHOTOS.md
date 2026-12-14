# Guide des photos — MIARADIA

Ce fichier liste les photos à fournir, leur emplacement exact et le rendu attendu.
Le code utilise déjà ces chemins : il suffit d’ajouter les fichiers dans `public/images/`.
Si une photo est absente, un visuel de secours (dégradé vert) ou les initiales s’affichent à la place.

## Règles générales

- **Format** : JPG (photos) ou PNG transparent (logos).
- **Couleur** : sRGB.
- **Poids** : viser moins de 300 Ko par photo, 500 Ko maximum pour le hero.
- **Pas de texte, logo ou filigrane** incrusté dans la photo.
- **Cadrage** : sujet principal centré, assez de recul pour que le recadrage mobile reste lisible.
- **Droits** : utiliser uniquement des photos prises par MIARADIA ou pour lesquelles l’accord des personnes est obtenu.

## Photos principales (obligatoires)

| Fichier | Section | Photo à utiliser | Dimensions conseillées | Poids max |
|---|---|---|---|---|
| `public/images/hero.jpg` | Accueil — Hero | Photo large et forte : patrouille, équipe en action ou communauté dans la forêt. Prévoir de l’espace sombre au centre pour le texte blanc. | 1920 × 1080 (16:9) | 500 Ko |
| `public/images/history.jpg` | À propos — Historique | Photo illustrant l’ancrage de MIARADIA : paysage de Fianarantsoa, réunion communautaire, terrain ou équipe. Plan large, pas un portrait. | 1600 × 900 (16:9) | 300 Ko |
| `public/images/mission.jpg` | Mission | Photo de mission : réunion avec les communautés, formation, atelier ou travail de terrain. Ambiance collaborative. | 1600 × 900 (16:9) | 300 Ko |
| `public/images/contact.jpg` | Contact | Photo accueillante : base-vie, bureau, équipe ou activité de terrain. Elle est affichée dans un panneau vertical : un cadrage 4:3 ou 3:4 fonctionne. | 1600 × 1200 (4:3) | 350 Ko |
| `public/images/cofav.jpg` | COFAV | Photo de conservation : patrouille, brigade, corridor forestier ou sensibilisation communautaire. Format bannière large. | 1600 × 900 (16:9) | 350 Ko |

## Photos de l’équipe (fortement recommandées)

Portraits cadrés de la même façon : visage centré, épaules visibles, arrière-plan neutre, lumière naturelle.
Format carré **800 × 800**, moins de 150 Ko par portrait.

| Fichier | Personne | Rôle affiché |
|---|---|---|
| `public/images/team/charles.jpg` | RAKOTONIRINA Charles Gilbert | Président Coordinateur |
| `public/images/team/michel.jpg` | RANDRIAMBOLOLONA Michel | Secrétaire général |
| `public/images/team/christine.jpg` | RAZAFINIRINA Christine | Assistante administrative |
| `public/images/team/louis.jpg` | RAFIAFLIANA Louis Parfait | Responsable infrastructures |

> Les photos actuelles `public/members/arivola.jpg`, `emeline.jpg`, `georges.jpg` et `peterson.jpg` ne correspondent pas aux identifiants de l’équipe. Il faut d’abord confirmer qui est qui, puis renommer la bonne photo avec le bon prénom.
> Si une personne ne souhaite pas apparaître, ne pas créer le fichier : ses initiales s’afficheront automatiquement.

## Logos partenaires (recommandés)

Logo sur fond transparent, avec une marge interne régulière.
Format **PNG 400 × 200** (ou SVG), moins de 80 Ko.

| Fichier | Partenaire |
|---|---|
| `public/images/partners/conservation-allies.png` | Conservation Allies |
| `public/images/partners/conservation-international.png` | Conservation International |
| `public/images/partners/undp-gef.png` | UNDP / GEF |
| `public/images/partners/fid.png` | FID |
| `public/images/partners/usaid-eri.png` | USAID / ERI |
| `public/images/partners/page-giz.png` | PAGE-GIZ |
| `public/images/partners/orn-haute-matsiatra.png` | ORN Haute Matsiatra |
| `public/images/partners/psdr-upep.png` | PSDR UPEP |

> Sans logo, les initiales du partenaire s’affichent. Ne pas utiliser un logo sans autorisation du partenaire.

## Galerie terrain (optionnelle, section actuellement masquée)

À fournir si la galerie doit être réactivée. Photos horizontales **1600 × 1200** ou **1200 × 900**, moins de 250 Ko.

| Fichier | Sujet attendu |
|---|---|
| `public/images/gallery/patrol.jpg` | Patrouille ou brigade dans le corridor COFAV |
| `public/images/gallery/community.jpg` | Réunion, sensibilisation ou dialogue communautaire |
| `public/images/gallery/training.jpg` | Formation, atelier ou renforcement de capacités |
| `public/images/gallery/forest.jpg` | Paysage forestier du COFAV |
| `public/images/gallery/health.jpg` | Activité santé / nutrition communautaire |
| `public/images/gallery/infrastructure.jpg` | Réalisation ou chantier communautaire |
| `public/images/gallery/research.jpg` | Collecte de données, GPS, cartographie |
| `public/images/gallery/drone.jpg` | Drone, vue aérienne ou suivi de la déforestation |

## Comment ajouter les photos

1. Créer les dossiers si nécessaire :
   - `public/images/`
   - `public/images/team/`
   - `public/images/partners/`
   - `public/images/gallery/`
2. Déposer les fichiers avec **exactement** les noms ci-dessus (minuscules, extension `.jpg` ou `.png`).
3. Vérifier le rendu avec :
   ```bash
   npm run dev
   ```
4. Pour publier :
   ```bash
   npm run build
   git add public/images
   git commit -m "content: ajouter les photos MIARADIA"
   git push origin main
   ```

## Textes alternatifs

Les textes alternatifs sont déjà définis dans `messages/fr.json` et `messages/en.json`.
Si le contenu réel d’une photo diffère du texte prévu, il faudra ajuster la clé `image_alt` correspondante.
