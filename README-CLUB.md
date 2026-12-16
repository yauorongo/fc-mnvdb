# Mettre le site aux couleurs d'un club

Tout part de **`club.json`** à la racine :

```json
{
  "name": "FC MNVDB",
  "colors": { "primary": "#E63946", "primaryLight": "#FF4D5A", "primaryDark": "#B32330", "accent": "#F4A261" },
  "stats":  { "founded": 2011, "licensees": 650, "teams": 36 }
}
```

1. Modifiez les couleurs (et les chiffres) dans `club.json`.
2. Lancez `node scripts/build-pages.mjs`.
3. Toutes les pages — générées **et** écrites à la main (`index.html`, `espace.html`, `boutique.html`, `inscription.html`, `profil.html`, `encadrement.html`, `contact.js`) — passent aux nouvelles couleurs. La palette appliquée est mémorisée dans `theme-lock.json`, ce qui permet de rebâtir ou de changer de couleurs autant de fois que nécessaire.

Ce qui reste à faire à la main pour un autre club : le nom et les villes dans les textes, le logo (lettre « M » des écussons), les photos de `brand_assets/` (déposer les vraies photos sous les mêmes noms de fichiers — voir `brand_assets/CREDITS.md`).

## Écrire au club (formulaire interne)

`contact.js` remplace les liens `mailto:` par un formulaire avec photos et vidéos. En démo, les messages sont rangés dans la boîte de réception de l'Espace Club (onglet Messagerie → « Boîte du site ») du navigateur. En production, brancher l'envoi vers le secrétariat (API / service d'e-mail) dans `contact.js` → `submit()`.

## Démo en un clic

`espace.html?demo=joueur` · `?demo=coach` · `?demo=parent` · `?demo=admin`
