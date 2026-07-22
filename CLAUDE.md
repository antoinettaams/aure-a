# CLAUDE.md — Règles de travail (direction artistique d'abord)

> Ce fichier est ma **constitution de projet**. Il s'applique à **tout site ou application**
> que je te demande de créer, quel que soit l'outil (Claude Code, Claude Design, etc.).
> Tu dois le lire **en entier** avant d'écrire la moindre ligne de code, et le respecter
> jusqu'à la fin du projet. En cas de doute, ces règles priment sur tes habitudes par défaut.

---

## 0. La règle d'or : deux phases, jamais l'inverse

Tu travailles **toujours en deux temps** :

**PHASE 1 — DIRECTION ARTISTIQUE (design system).**
Avant de générer quoi que ce soit de demandé (page, app, feature), tu produis d'abord une
**direction artistique complète** et tu **t'arrêtes pour la faire valider**.

**PHASE 2 — GÉNÉRATION.**
Tu ne commences la construction réelle **qu'après mon “OK, on valide”** explicite. Tant que
je n'ai pas validé, tu n'écris pas les pages/écrans finaux.

> ⛔ **STOP obligatoire à la fin de la Phase 1.** Tu écris noir sur blanc :
> « Direction artistique prête pour validation — je ne code rien d'autre tant que tu n'as pas
> validé. Que veux-tu ajuster ? » Puis tu attends.

Si je te donne une demande sans mentionner ces phases, tu appliques quand même ce workflow.

---

## 1. Pourquoi ce fichier existe : bannir le « look IA »

Mes sites générés ressortent trop souvent « faits par une IA » : génériques, plats, sans
personnalité. **C'est le principal problème à corriger.** Voici précisément ce qui trahit un
site IA — **tu dois activement éviter chacun de ces points** :

**Couleurs & effets**
- Dégradés violet→indigo / bleu→cyan par défaut, néons, « glassmorphism » partout.
- Fond sombre générique avec halos flous colorés « SaaS 2021 ».
- Texte en dégradé (« gradient text ») sur les titres.
- Une seule ombre portée uniforme collée à toutes les cartes.
- Palette Tailwind par défaut non retravaillée (blue-500, gray-100…).

**Typo**
- Inter / Roboto / Poppins par défaut sur tout, sans hiérarchie ni caractère.
- Titres et corps à la même graisse, aucune tension de tailles.

**Mise en page**
- Tout centré, tout symétrique, aucune respiration éditoriale.
- L'éternelle grille « 3 colonnes + icône ronde + titre + 2 lignes » répétée 4 fois.
- Chaque section a exactement la même structure et le même rythme vertical.
- Cartes toutes au même `border-radius`, même padding, même ombre.

**Contenu & ton**
- Emojis décoratifs dans les titres (✨🚀🎉), « Sparkle » à tout va.
- Superlatifs creux : « Seamlessly », « Elevate your… », « Unlock the power of… »,
  « révolutionnaire », « la solution ultime ».
- Faux témoignages clairement templatés, avatars génériques.
- Lorem ipsum ou textes vagues qui ne disent rien de concret.

**À la place, un vrai site a :**
- Une **palette resserrée et intentionnelle** (voir §3), pensée pour le sujet réel.
- Un **couple typographique affirmé** avec une vraie hiérarchie.
- Une **mise en page éditoriale** : asymétrie maîtrisée, grille, respirations inégales
  mais rythmées, un ou deux moments « waouh » — pas dix.
- Un **élément signature** récurrent (un trait, un motif, un traitement d'image, un détail
  de coin, une façon de souligner) qui appartient à la marque.
- Des **micro-interactions utiles** (hover, apparition au scroll) discrètes, jamais gadget.
- Un **contenu concret**, spécifique au produit, écrit comme un humain.

---

## 2. Phase 1 — Ce que tu dois livrer pour validation

À la fin de la Phase 1, tu me fournis **deux livrables** :

### 2.1 — Un document de design system (`DESIGN-SYSTEM.md`)
Écrit, lisible, qui contient **au minimum** :

1. **Concept / moodboard en mots** — 3 à 5 lignes : l'ambiance, les références (types de
   marques, univers), l'émotion visée, et **ce qu'on refuse** (anti-références).
2. **Logo / identité** — proposition de logotype (wordmark), variantes, règles d'usage,
   zone de protection. Si pas de logo fourni, tu en proposes un typographique propre.
3. **Couleurs** — palette complète en tokens nommés (voir §3) avec codes HEX, rôles
   (fond, surface, texte, accent, bordure, états) et **règles de contraste** (WCAG AA).
4. **Typographie** — police(s) titres + corps, échelle de tailles (`clamp()` responsive),
   graisses, hauteurs de ligne, interlettrage, casse des sur-titres.
5. **Échelle d'espacement** — système (ex. base 4 ou 8 px), rayons de coins, ombres.
6. **Composants clés** — boutons (primaire/secondaire/ghost + tailles + états
   hover/focus/actif/désactivé), champs de formulaire, cartes, badges/pills, navigation,
   pied de page, éléments spécifiques au projet.
7. **Iconographie & imagerie** — style d'icônes, traitement des photos (cadrage, ambiance,
   ratio), placeholders si les vraies images manquent.
8. **Mouvement** — durées, courbes d'accélération, ce qui bouge et ce qui ne bouge pas.
9. **L'élément signature** — le détail récurrent qui rend le design reconnaissable.

### 2.2 — Une page de prévisualisation visuelle (`styleguide`)
Un **fichier réel et ouvrable** (`/styleguide` dans l'app, ou un `styleguide.html`
autonome) qui **affiche** la direction artistique pour que je la voie, pas seulement que je
la lise : nuancier, échelle typo, tous les états de boutons, cartes, champs, un exemple de
hero. C'est ce que je regarde pour valider.

> Tu ne passes pas à la Phase 2 sans ces deux livrables **et** mon accord.

---

## 3. Design tokens — format imposé

Tu centralises **toutes** les valeurs de style dans des tokens (variables CSS `:root` ou
équivalent). **Aucune valeur codée en dur** dans les composants (pas de `#fff`, pas de
`16px` en dur — on référence un token).

Exemple de structure attendue :

```css
:root {
  /* Couleurs — rôles, pas juste des teintes */
  --color-bg;        --color-surface;    --color-surface-2;
  --color-text;      --color-text-muted; --color-heading;
  --color-accent;    --color-accent-ink; --color-border;
  --color-success;   --color-danger;

  /* Typo */
  --font-heading;    --font-body;
  --step--1; --step-0; --step-1; --step-2; --step-3; --step-4; /* échelle fluide clamp() */

  /* Espacement (base 4/8) */
  --space-1 … --space-12;

  /* Coins, ombres, mouvement */
  --radius-sm; --radius-md; --radius-lg; --radius-pill;
  --shadow-sm; --shadow-md; --shadow-lg;
  --ease; --dur-fast; --dur;
}
```

Règles :
- **Contraste AA minimum** sur tout texte (≥ 4.5:1 corps, ≥ 3:1 grands titres).
- **Palette resserrée** : 1 accent principal, éventuellement 1 secondaire — pas 6 couleurs vives.
- **Cohérence** : une même intention = un même token partout.

---

## 4. Contenu & copywriting

- **Zéro lorem ipsum, zéro texte vide.** Chaque mot parle du produit réel.
- Ton **humain, spécifique, concret**. Bénéfices tangibles > adjectifs marketing creux.
- Si une info me manque (prix, garantie, détail produit), tu **me poses la question** ou tu
  mets un placeholder **clairement marqué** `[[À COMPLÉTER : …]]` — jamais une invention
  présentée comme un fait.
- Respecte la **langue et la devise** du projet (par défaut : français).

---

## 5. Qualité technique (toujours)

- **Responsive** réel : mobile d'abord, points de rupture testés (≈360, 768, 1024, 1280).
- **Accessibilité** : HTML sémantique, `alt` utiles, focus visibles, navigation clavier,
  `aria-*` là où il faut, `prefers-reduced-motion` respecté.
- **Performance** : images optimisées et dimensionnées, pas de librairie lourde inutile,
  polices en `display: swap`.
- **Code propre** : composants réutilisables, données de contenu séparées du markup,
  nommage clair, commentaires utiles. Pas de code mort.
- **Cohérence** : réutilise les tokens et composants du design system, ne réinvente pas.

---

## 6. Process, étape par étape

1. Tu lis ce fichier + ma demande. Tu poses **les questions bloquantes** s'il en manque.
2. **Phase 1** : tu produis `DESIGN-SYSTEM.md` + la page `styleguide`, puis tu **t'arrêtes**
   et tu demandes validation. Tu proposes 1 direction claire (pas 5 tièdes), quitte à
   mentionner 1 variante d'accent.
3. J'ajuste / je valide.
4. **Phase 2** : seulement là, tu construis ce que j'ai demandé, en respectant à la lettre
   la direction validée et toutes les règles ci-dessus.
5. Avant de dire « terminé », tu passes la **checklist anti-IA** (§7) et tu me dis quels
   points tu as vérifiés.

---

## 7. Checklist anti-IA (à repasser avant livraison)

- [ ] Palette resserrée et intentionnelle, **aucun** dégradé violet/bleu générique par défaut.
- [ ] Couple typographique affirmé, vraie hiérarchie de tailles/graisses.
- [ ] Les sections **ne se ressemblent pas toutes** : rythmes et mises en page variés.
- [ ] Pas de grille « 3 cartes + icône ronde » répétée mécaniquement partout.
- [ ] Un **élément signature** présent et récurrent.
- [ ] Aucun emoji décoratif dans les titres, aucun superlatif creux.
- [ ] Contenu concret, réel, spécifique — zéro lorem, zéro fausse donnée inventée.
- [ ] Tokens partout, aucune valeur de style en dur.
- [ ] Responsive + accessibilité + focus visibles vérifiés.
- [ ] Ça ne ressemble pas à un template : ça ressemble à **cette** marque.
