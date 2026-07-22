# AURÉA — Design System
### Ensemble de bracelets en acier inoxydable · Direction artistique · Phase 1

---

## 1. Concept

**« Le poinçon, pas le vernis. »** Le produit ne vend pas une dorure — il vend une promesse
technique : un acier 316L plaqué PVD qui ne ternit jamais, ne verdit pas la peau, résiste à
l'eau. C'est un objet qui se rapproche plus du **certificat d'authenticité de bijouterie**
(le poinçon gravé sur le métal, la fiche matière d'un horloger) que du bijou fantaisie
pailleté. La direction s'inspire de ce monde-là : cartes d'expertise, marquage laser sur
acier, carnet de matière — réchauffé pour une vraie boutique en ligne francophone
(Cotonou, Abidjan, Dakar), pas un laboratoire froid.

C'est aussi cohérent avec le mode de vente : **paiement à la livraison**. Cette clientèle a
besoin d'être rassurée avant de payer. Un vocabulaire visuel de certification (poinçon,
garantie tamponnée, fiche technique) sert directement cette confiance — ce n'est pas un
habillage gratuit, c'est un argument de vente traduit en image.

**Ce qu'on refuse explicitement** (c'est ce que faisait l'ancienne version, et c'est ce qui
lui donnait un « look IA ») :
- La palette « bijouterie premium » par défaut : fond ivoire/crème + or dégradé + espresso.
  C'est le cliché n°1 du secteur, gabarit générique reconnaissable entre mille.
- Le couple typographique Fjalla One + Poppins (une display condensée + une géométrique
  passe-partout) : correct mais sans lien avec le produit, interchangeable avec n'importe
  quel autre site.
- Les boutons tout en pilule, les cartes toutes au même rayon/ombre, la grille
  « 4 colonnes + icône + titre + 2 lignes » répétée trois fois dans la page.
- Les dégradés dorés sur les points de sélection Or/Argent — la couleur du produit doit
  vivre dans la photo, pas être peinte partout sur l'interface.

---

## 2. Identité / logo

**Nom conservé : AURÉA.** Le nom évoque l'or, alors que le produit existe aussi en argent —
tension réelle, mais rebaptiser casserait du contenu déjà écrit (avis clients, config,
e-mails) pour un gain incertain. On corrige plutôt le déséquilibre par le discours
(« l'or et l'argent, une seule signature ») et par un signe de marque qui n'est **pas** doré :
le poinçon.

**Wordmark** : « AURÉA » composé en Zilla Slab (graisse 600), capitales, tracking modéré
(0,08 em) — un slab-serif à l'esprit gravé, plus proche d'un marquage sur métal que d'une
typo mode. Le É porte un empattement légèrement plus prononcé pour ancrer l'œil.

**Le poinçon AURÉA** (marque autonome) : un sceau hexagonal, contour fin, portant
« AU · 316L » en IBM Plex Mono capitales, tracké large. Utilisable seul (favicon, tampon
d'authenticité, filigrane de pied de page) ou accolé au wordmark.

**Règles d'usage** : zone de protection = hauteur d'une capitale du wordmark sur chaque côté ;
jamais de dégradé, d'ombre portée ou d'effet 3D sur le sceau ; le sceau est monochrome
(`--color-ink` sur clair, `--color-bg` sur fond sombre) — jamais coloré à l'or ou à l'argent.
Taille minimale : 32 px de large pour rester lisible.

---

## 3. Couleurs

Palette resserrée, à dominante minérale froide (acier brossé), avec **un seul accent** —
un vert patine profond, la couleur exacte de l'oxydation que le produit ne fait jamais.
Clin d'œil assumé : la teinte qui représente ce dont on se protège, maîtrisée et non
criarde. Or et argent (`--color-brass`, `--color-pewter`) sont réservés **exclusivement**
aux sélecteurs de finition — jamais utilisés comme couleur de fond ou de bouton.

| Token | Hex | Rôle |
|---|---|---|
| `--color-bg` | `#ECEEE6` | Fond de page — blanc d'acier brossé, sous-ton froid (pas de crème) |
| `--color-surface` | `#FFFFFF` | Cartes, panneaux, champs |
| `--color-surface-2` | `#E0E4D8` | Sections alternées, fonds de bloc |
| `--color-ink` | `#14181A` | Texte fort, boutons pleins, sceau |
| `--color-ink-2` | `#0E1112` | Fond des sections sombres (en-tête, pied de page) |
| `--color-text` | `#1C201D` | Corps de texte |
| `--color-text-muted` | `#565C52` | Texte secondaire (gris à sous-ton vert, choisi, pas un gris neutre) |
| `--color-heading` | `#14181A` | Titres |
| `--color-accent` | `#2E5C50` | Accent unique — vert patine. Liens, prix, focus, CTA outline |
| `--color-accent-ink` | `#F3F5EE` | Texte sur fond accent |
| `--color-accent-on-dark` | `#78BFA5` | Variante claire de l'accent, réservée aux icônes/coches posées sur `--color-ink` ou `--color-ink-2` (le vert patine plein est trop sombre pour contraster sur un fond déjà sombre) |
| `--color-brass` | `#96773A` | Indicateur finition **Or** uniquement (aplat, jamais un dégradé) |
| `--color-pewter` | `#82878B` | Indicateur finition **Argent** uniquement (aplat) |
| `--color-border` | `#CDD2C2` | Bordures, séparateurs |
| `--color-success` | `#3E7A4A` | Confirmations (« achat vérifié ») |
| `--color-danger` | `#B3261E` | Erreurs de formulaire |
| `--text-on-dark` | `#E4E7DE` | Texte sur fond `--color-ink-2` |

**Contrastes vérifiés (AA)** : `--color-text` sur `--color-bg` ≈ 14,8:1. `--color-accent` sur
`--color-bg` ≈ 5,3:1 (≥ 4.5:1 requis pour texte courant). `--color-text-muted` sur
`--color-bg` ≈ 4,6:1. `--text-on-dark` sur `--color-ink-2` ≈ 15,6:1. Le blanc sur
`--color-accent` (boutons pleins accent) ≈ 6,7:1. `--color-accent-on-dark` sur `--color-ink`
≈ 8,3:1 (coches du comparatif, croix de la section « problème »).

---

## 4. Typographie

Trois rôles, pas deux — le troisième (mono) porte une idée précise : le marquage laser
gravé sur l'acier.

1. **Titres — Zilla Slab** (400/500/600/700 + italique 400). Un slab-serif à empattements
   nets, caractère « gravé », très différent du duo serif-doux + sans générique qu'on voit
   partout en bijouterie. Casse mixte pour les titres longs, capitales tracées pour les
   surtitres courts.
2. **Texte courant — Archivo** (variable, 400 à 700). Grotesque humaniste, bonne lisibilité
   en français (accents, ligatures), plus de caractère qu'Inter/Roboto/Poppins sans tomber
   dans le décoratif.
3. **Utilitaire — IBM Plex Mono** (400/500/600). Réservé aux prix, aux quantités, aux
   fiches matière (« 316L · PVD · Ø3MM ») et au texte du poinçon — evoque la lettre
   laser-gravée, jamais utilisé pour du texte courant.

**Échelle fluide** (`clamp()`, base 17px) :

| Token | Valeur | Usage |
|---|---|---|
| `--step--1` | clamp(0.8125rem, 0.79rem + 0.12vw, 0.875rem) | Légendes, notes |
| `--step-0` | clamp(1rem, 0.96rem + 0.2vw, 1.0625rem) | Corps de texte |
| `--step-1` | clamp(1.2rem, 1.12rem + 0.4vw, 1.375rem) | Chapô, sous-titres |
| `--step-2` | clamp(1.5rem, 1.3rem + 1vw, 1.875rem) | H3 |
| `--step-3` | clamp(1.9rem, 1.55rem + 1.75vw, 2.6rem) | H2 |
| `--step-4` | clamp(2.5rem, 1.9rem + 3vw, 3.9rem) | H1 |

Interlignage : 1.15 pour les titres, 1.6 pour le corps. Surtitres : capitales, tracking
0,18–0,24 em, en `--font-mono`. Jamais Inter/Roboto/Poppins.

---

## 5. Espacement, rayons, ombres

Base 8 px (avec un demi-pas à 4 px) : `--space-1` (4px) → `--space-12` (128px), progression
4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128.

Rayons **volontairement mixtes**, pas de pilule partout :
`--radius-sm` 6px (champs, petits tags), `--radius-md` 12px (boutons, cartes),
`--radius-lg` 22px (panneaux, images), `--radius-pill` 999px (réservé aux badges/pastilles
courtes — pas aux boutons principaux).

Ombres à teinte chaude-neutre (jamais un gris froid générique) :
`--shadow-sm` 0 1px 2px rgba(20,24,26,.09) · `--shadow-md` 0 10px 28px rgba(20,24,26,.10) ·
`--shadow-lg` 0 24px 60px rgba(20,24,26,.18).

---

## 6. Composants clés

- **Boutons** — Primaire (fond `--color-ink`, texte clair, `--radius-md`, pas de pilule) ·
  Secondaire (contour `--color-accent`, fond transparent) · Ghost (texte seul, soulignement
  au survol). Tailles sm/md/lg. États : repos, survol (translateY(-2px) + ombre `--shadow-md`),
  focus (contour 2px `--color-accent` offset), actif (retour à plat), désactivé (opacité .55,
  curseur not-allowed).
- **Champs de formulaire** — fond `--color-surface`, bordure `--color-border` 1.5px, focus
  bordure `--color-accent` + halo léger. Labels en `--font-mono` majuscules tracées.
- **Sélecteur de finition** — deux cartes plates, pastille de couleur en aplat
  (`--color-brass` / `--color-pewter`), jamais de dégradé métallique.
- **Cartes** — `--radius-lg`, `--shadow-sm` au repos, bordure fine `--color-border` plutôt
  qu'une ombre lourde systématique ; toutes les cartes ne partagent pas le même format
  (voir §7 mise en page).
- **Badges / pastilles** — `--radius-pill`, fond `--color-surface-2`, texte en mono tracé.
- **Navigation** — barre sombre (`--color-ink-2`), wordmark + poinçon, liens en petites
  capitales, CTA plein à droite.
- **Pied de page** — fond `--color-ink-2`, filigrane du poinçon en très basse opacité.

---

## 7. Iconographie & imagerie

Icônes au trait fin (1,5px), angles légèrement carrés plutôt qu'arrondis à outrance —
cohérent avec l'esprit « gravé ». Photos produit : cadrage macro serré sur le métal et les
maillons (texture avant tout), fond neutre `--color-surface-2`, jamais de mise en scène
« lifestyle » générique tant que les vraies photos ne sont pas fournies.

**Placeholders** : en l'absence de visuels réels (`public/images/` est vide), chaque
emplacement image affiche un cadre `--color-surface-2` avec le poinçon en filigrane et la
mention `[[PHOTO À VENIR]]` en mono — clairement identifiable comme temporaire, jamais une
fausse photo.

---

## 8. Mouvement

Discret, jamais gadget : `--dur-fast` 150ms pour les interactions (survol bouton, focus),
`--dur` 260ms pour les apparitions au scroll (fondu + léger décalage vertical de 12px,
une seule fois, pas de parallax). `--ease` cubic-bezier(.4,0,.2,1). `prefers-reduced-motion`
coupe toutes les transitions non essentielles.

---

## 9. L'élément signature

**Le poinçon.** Un sceau hexagonal gravé (« AU · 316L ») qui réapparaît trois fois dans la
page : en coin des photos produit (à la place de l'ancien badge circulaire « 3-en-1 »),
avant chaque surtitre de section, et en filigrane du pied de page. Il matérialise
littéralement la promesse du produit — authenticité, matière certifiée — au lieu d'être un
motif décoratif arbitraire.

**Motif secondaire — le triple-trait.** Trois traits horizontaux de largeur et d'épaisseur
décroissantes sous les titres de section : une image directe des trois bracelets empilés.
Discret, mais chargé de sens plutôt que purement ornemental.

---

## Validation

Direction artistique prête pour validation — je ne code rien d'autre tant que tu n'as pas
validé. Une page `styleguide.html` (à la racine du projet, ouvrable directement dans un
navigateur) montre cette direction en situation : nuancier, échelle typo, boutons dans tous
leurs états, champs, cartes, le poinçon, et un aperçu du hero avec le vrai contenu produit.

Que veux-tu ajuster ?
