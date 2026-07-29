# Prompt Claude Design — Générer des créatives images produit (réutilisable)

> Prompt **généraliste** à adapter à chaque produit. Je fournis des **photos du produit**,
> tu produis des **créatives publicitaires image** prêtes à exporter/éditer dans Canva.
> Remplace le bloc « BRIEF PRODUIT » puis déroule le workflow. Ne rien inventer comme donnée
> (prix, promo, garantie) : demande-moi ou mets un placeholder `[[À COMPLÉTER : …]]`.

---

## 0. BRIEF PRODUIT (à remplir à chaque fois)

- **Produit** : [[nom]] — [[catégorie, ex. bijou / ensemble de bracelets]]
- **Description courte** : [[1–2 phrases concrètes]]
- **Variantes** : [[ex. Or / Argent]]
- **Bénéfices clés (dans l'ordre)** : [[ex. ne ternit pas · waterproof · hypoallergénique · 3-en-1]]
- **Prix / offre** : [[ex. 12 900 F, −41 %, livraison gratuite, paiement à la livraison]] `[[À COMPLÉTER si vide]]`
- **Cible / marché** : [[ex. femmes, Bénin / Afrique de l'Ouest francophone]]
- **Langue & devise** : [[français · FCFA]]
- **Marque / nom à afficher** : [[ex. AURÉA]]
- **Photos fournies** : [[nombre + ce qu'elles montrent : packshot, porté, macro…]]
- **Angles prioritaires** : [[laisser vide pour que tu proposes, ou imposer une liste]]
- **Formats voulus** : [[ex. 1:1 feed, 4:5 feed, 9:16 story/reel]]
- **Nombre de créatives** : [[ex. 8–12]]

**Exemple déjà en cours (AURÉA)** : ensemble de 3 bracelets à superposer (jonc plat + chaîne
gourmette **fine** + chaîne fine), acier 316L doré PVD, or & argent, ne ternit pas / waterproof /
hypoallergénique, 12 900 F (−41 %), livraison gratuite + paiement à la livraison, cible Bénin,
mannequins **noirs**, FR/FCFA.

---

## 1. Outils & compétences à mobiliser (fais-le d'abord)

Avant de produire, repère et active ce qui est disponible :

- **Connecteur Canva (MCP)** : pour rechercher des brand templates, créer les designs,
  et **exporter** (PNG/PDF). C'est l'outil de composition final — les créatives doivent être
  des **designs Canva éditables**, pas juste des images plates.
- **Compétences (skills)** utiles si présentes : une skill de design/template (ex.
  `adobe-design-from-template` ou `canva-creator`), une skill de copywriting marketing
  (`marketing:draft-content`), et une skill de critique/QA design (`design:design-critique`,
  `design:ux-copy`). Lis leurs instructions avant de t'en servir.
- **Recherche web / Pinterest** : Pinterest est une mine d'or pour des créatives produit pro.
  Utilise la navigation/recherche web pour explorer Pinterest + le web (voir §2). Si un
  connecteur de recherche/scraping est dispo, sers-t'en ; sinon navigateur.

Si un outil manque (ex. Canva non connecté), **dis-le-moi** et propose l'alternative
(livrer des maquettes HTML/PNG exportables) plutôt que de bloquer.

---

## 2. Étape 1 — Recherche & benchmark (avant de créer)

Objectif : t'inspirer des **meilleures créatives de produits similaires**, pas repartir de zéro.

1. **Pinterest** : recherche des requêtes du type « [[catégorie]] ad creative »,
   « [[catégorie]] product ad », « jewelry instagram ad », « skincare ad design »,
   « [[produit]] campaign », en FR et EN. Repère 10–20 références fortes.
2. **Canva** : parcours les brand templates / modèles d'annonces de la catégorie pour voir
   les mises en page qui marchent (feed, story, promo).
3. **Web** : jette un œil aux pages produit / pubs de marques de référence du secteur.
4. **Synthèse** : résume en quelques lignes les **patterns gagnants** observés — types de
   layouts, placement produit, hiérarchie du texte, hooks, couleurs, typographies, usage du
   « avant/après », des badges, des prix. Cite 3–5 références (liens). **Montre-moi cette
   synthèse + les angles proposés AVANT de générer** (point de validation).

---

## 3. Étape 2 — Angles créatifs (choisis selon le produit)

Propose et retiens les angles pertinents (vise 4 à 8). Banque d'angles :

- **Bénéfice n°1 en héro** (ex. « ne ternit pas »), preuve visuelle à l'appui.
- **Problème → solution** (le bijou fantaisie qui verdit / ternit vs le nôtre).
- **Avant / après** ou **comparatif** (nous vs bijou bas de gamme ; or vs argent).
- **3-en-1 / composition** (les pièces séparées puis superposées).
- **Porté / lifestyle** (au poignet, en situation réelle, mannequin de la cible).
- **Preuve sociale** (note, nombre d'avis, citation cliente — sans inventer de chiffres).
- **Offre / promo** (prix barré, −X %, livraison gratuite, paiement à la livraison).
- **Macro / matière** (gros plan finition, « qualité »).
- **Cadeau** (écrin, occasion à offrir).

Pour chaque angle retenu : une phrase de concept + le **hook** (accroche courte FR).

---

## 4. Étape 3 — Production des créatives

Pour chaque angle × format demandé, crée une créative **dans Canva** (design éditable) :

- **Source produit** : utilise les **photos fournies** (détourage propre si besoin). Ne
  déforme pas le produit, ne réinvente pas sa forme (respecte les détails réels, ex. une
  chaîne fine reste fine).
- **Formats** : par défaut `1:1` (1080×1080), `4:5` (1080×1350), `9:16` (1080×1920). Adapte
  la compo à chaque ratio, ne te contente pas de recadrer.
- **Copy** : courte, concrète, en **français**, ton humain — pas de superlatif creux
  (« révolutionnaire », « ultime »). Accroche + 1 bénéfice + CTA (« Commander », « Je
  commande »). Prix/offre seulement si fournis.
- **Hiérarchie** : un message dominant par créative, produit bien lisible, CTA clair.
- **Marque** : nom/logo discret et cohérent, palette et typo alignées sur l'identité du
  produit (reprends celles du site si dispo).
- **Quantité** : produis **assez de variantes** (viser [[nombre]] ; par défaut 8–12) en
  couvrant plusieurs angles et au moins 2 formats.

### Garde-fous « pas de look IA » (obligatoire)
- Pas de dégradé violet/bleu générique, pas de glassmorphism, pas d'emoji décoratif dans les
  titres, pas de faux témoignages templatés.
- Mises en page **variées** d'une créative à l'autre (pas le même gabarit répété).
- Mannequins/mains cohérents avec la cible : pour un marché **béninois**, ce sont des
  **personnes noires**.
- Fidélité produit avant tout : le visuel doit ressembler au **vrai** produit fourni.

---

## 5. Étape 4 — Export & remise

- Range les designs dans un **dossier Canva** nommé « Créatives — [[produit]] ».
- **Exporte** chaque créative (PNG haute qualité ; PDF si besoin d'impression) et laisse les
  designs **éditables dans Canva** pour retouches ultérieures.
- Rends-moi la **liste** : nom de chaque créative, angle, format, lien Canva + fichier exporté.

---

## 6. Ordre d'exécution (résumé)

1. Lire le BRIEF PRODUIT + vérifier outils/skills dispo.
2. Recherche Pinterest + Canva + web → **synthèse + angles proposés → validation**.
3. Après mon OK : produire les créatives dans Canva (angles × formats).
4. Export + dossier + liste de remise.
5. Repasser la **checklist** ci-dessous avant de dire « terminé ».

## 7. Checklist avant remise
- [ ] Recherche réelle faite (Pinterest + Canva + web), références citées.
- [ ] Angles validés avant production.
- [ ] Produit fidèle (formes/détails réels respectés), photos fournies bien utilisées.
- [ ] Copy FR concrète, aucun superlatif creux, CTA clair, prix/offre seulement si fournis.
- [ ] Mannequins/mains cohérents avec la cible (Bénin → personnes noires).
- [ ] Layouts variés, aucun look IA générique.
- [ ] Designs Canva éditables + exports livrés + liste fournie.
