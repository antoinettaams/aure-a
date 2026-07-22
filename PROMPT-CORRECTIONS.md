# Prompt de retouches à coller dans Claude Code

Le site est bon dans l'ensemble, on garde la direction artistique. Quelques retouches ciblées
à faire (respecte `CLAUDE.md` : tokens partout, aucune valeur en dur, checklist anti-IA).
**N'ajoute pas d'images** : je m'occupe des vraies photos moi-même, laisse les emplacements
placeholder tels quels.

## 1. Contraste du tableau comparatif (« Nous contre eux »)
Dans la colonne AURÉA (fond sombre), les coches sont en gris foncé sur du quasi-noir : elles
sont à peine lisibles. Rends-les clairement visibles :
- Coches AURÉA en **accent or** (ou vert) bien contrasté sur le fond sombre — vise un
  contraste AA.
- Vérifie aussi la lisibilité de l'en-tête de colonnes (« AURÉA » vs « Bijoux fantaisie ») et
  des libellés de lignes sur ce fond sombre.
- Les croix de la colonne « bijoux fantaisie » doivent rester lisibles mais visuellement plus
  discrètes que les coches AURÉA.

## 2. Micro-copie du titre comparatif
« Un cran au-dessus, **poste par poste** » sonne comme un anglicisme. Remplace par une
formule plus naturelle en français, par ex. **« Un cran au-dessus, point par point »**.
Profites-en pour relire les titres/sur-titres de la page et corriger toute tournure du même
genre.

## 3. Responsive mobile à vérifier et corriger
Teste réellement le rendu en largeurs **360, 390 et 768 px** et corrige ce qui casse. Points
d'attention :
- La **fiche produit** (galerie + infos) doit passer proprement en une seule colonne, image
  au-dessus, sans débordement ni chevauchement.
- Le **tableau comparatif** doit rester lisible sur petit écran (pas de scroll horizontal
  cassé, colonnes qui ne se tassent pas).
- **Barre d'annonce, en-tête et navigation** : vérifie qu'il n'y a pas de débordement
  horizontal, et que le menu reste utilisable au pouce.
- Espacements et tailles de titres cohérents via l'échelle `clamp()` déjà en place.

Quand c'est fait, dis-moi précisément ce que tu as changé et confirme les points de la
checklist anti-IA que tu as revérifiés.
