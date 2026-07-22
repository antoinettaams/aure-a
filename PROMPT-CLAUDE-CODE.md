# Prompt à coller dans Claude Code

> À utiliser depuis le dossier du projet, avec `CLAUDE.md` présent à la racine.
> Colle tout le bloc ci-dessous.

---

Avant toute chose : lis **intégralement** `CLAUDE.md` et applique le workflow en deux phases.
**Tu ne codes aucune page finale tant que je n'ai pas validé la direction artistique.**

## Contexte du projet

C'est un site **e-commerce mono-produit** (Next.js 15 / React 19, déjà en place) pour un
**ensemble de bracelets**. La version actuelle fonctionne mais fait « trop générique / faite
par une IA » : je veux la **reprendre proprement**, avec une vraie direction artistique et
des sections réellement intéressantes.

**À conserver (ne casse pas ça) :**
- Stack **Next.js (App Router) + React**, TypeScript.
- Langue **français**, devise **FCFA** (format actuel : `12 900 F`).
- **Paiement à la livraison** via le formulaire **Formspree** existant (composants
  `OrderProvider`, `OrderButton`, config dans `lib/config.ts`). Garde la logique de commande.
- Cible : clientèle **francophone d'Afrique de l'Ouest** (avis de Cotonou, Abidjan, Dakar).

**Le produit :**
- **Un ensemble de 3 bracelets à superposer** : un jonc large poli + une maille gourmette +
  une chaîne fine.
- **Acier inoxydable 316L**, placage **PVD** : anti-ternissement, ne verdit pas la peau.
- **Waterproof** (douche, mer, piscine, sport), **hypoallergénique, sans nickel**.
- **Deux finitions : Or et Argent** → c'est la **variante** à sélectionner.
- Prix : **12 900 F** (barré 22 000 F, −41 %), **livraison gratuite**, **paiement à la
  livraison**, garantie 30 jours satisfait ou remboursé.

Réutilise et **améliore** le contenu déjà écrit dans `app/page.tsx` (bénéfices, FAQ, avis,
comparatif). Ne réinvente pas de fausses données ; garde les avis existants. Les vraies
photos ne sont pas encore là (`public/images/` est vide) : prévois des emplacements image
propres, avec un placeholder élégant tant que je n'ai pas fourni les visuels.

## Phase 1 — Direction artistique (à me livrer d'abord)

Produis `DESIGN-SYSTEM.md` + une page `/styleguide`, puis **arrête-toi et demande
validation**. Je veux une identité **joaillerie premium et chaleureuse**, pas un template
SaaS : pense « boutique de bijoux en acier doré », matière, éclat, élégance. Propose : nom/
logotype (le nom actuel est **AURÉA**, tu peux le garder ou proposer mieux), palette
resserrée, couple typographique affirmé, boutons et composants, traitement des photos, et
**un élément signature**. Une direction claire, pas cinq.

## Phase 2 — Après ma validation

Reconstruis le site comme une **page produit e-commerce** propre et rythmée (une seule page,
scroll). Sections attendues (ordre indicatif, fais-les **visuellement variées**, pas toutes
sur le même moule) :

1. **Barre d'annonce** + en-tête sobre (logo, ancres, CTA).
2. **Section « PRODUIT »** — le cœur, en **vraie fiche produit e-commerce** :
   - **Photos sur le côté** (galerie à gauche : image principale + miniatures cliquables).
   - À droite : **titre du produit**, note/avis, **prix** (actuel + barré + remise),
     **sélecteur de variante Or / Argent** (qui change l'image affichée), **bénéfices clés**
     en liste courte, **bouton de commande** (Formspree, paiement à la livraison), et une
     rangée **d'assurances/réassurance** (ne ternit pas · livraison gratuite · garantie
     30 j · paiement à la livraison).
3. **Bénéfices détaillés** (format éditorial avec visuels sur le côté, pas 4 cartes
   identiques).
4. **Matière & fabrication** (acier 316L / PVD) — moment « matière », texte + image.
5. **Façons de porter** (superposé / minimaliste / cadeau) — avec un emplacement vidéo.
6. **Comparatif « vs bijoux fantaisie »**.
7. **Avis clientes** (garder les témoignages existants).
8. **Garantie 30 jours** + **FAQ**.
9. **CTA final** + pied de page.

Contraintes rappelées : **tokens partout** (aucune valeur en dur), responsive mobile-first,
accessibilité (focus visibles, `alt`, clavier), contenu concret en français, et surtout
**repasse la checklist anti-IA de `AGENTS.md`** avant de me dire que c'est terminé — en me
listant ce que tu as vérifié.

Commence par la **Phase 1** uniquement.
