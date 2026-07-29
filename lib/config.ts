// Paramètres commerciaux centralisés
export const UNIT_PRICE = 9900; // prix unitaire en FCFA
export const OLD_PRICE = 15000; // prix barré
export const SHIPPING = 0; // livraison gratuite
export const CURRENCY = "F"; // suffixe affiché

export function formatPrice(n: number): string {
  return n.toLocaleString("fr-FR") + " " + CURRENCY;
}

// Nom du produit (réutilisé dans la modale et l'e-mail de commande).
export const PRODUCT_NAME = "L'Ensemble Trio de Bracelets AURÉA";

// E-mail destinataire des commandes (pour info / affichage).
export const ORDER_EMAIL = "antoinettaams@gmail.com";

// Meta (Facebook) Pixel — compte publicitaire « AZ boutique ».
export const META_PIXEL_ID = "1336370611817745";
// Devise ISO 4217 envoyée dans les événements pixel (FCFA = XOF).
export const META_CURRENCY = "XOF";

// Identifiant du formulaire Formspree (https://formspree.io/f/XXXXXXX).
// Collez le vôtre dans .env.local : NEXT_PUBLIC_FORMSPREE_ID=xxxxxxx
export const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";
export const FORMSPREE_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : "";
