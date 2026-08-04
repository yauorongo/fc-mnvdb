# Agenda en direct depuis la FFF — sans clé, sans hébergement

Le site affiche le **calendrier / résultats / classement** dans son propre style.
Les données viennent du fichier **`agenda.json`**, qu'un **robot gratuit GitHub Actions**
régénère automatiquement à partir de la FFF. Le site reste 100 % statique.

```
  Robot GitHub Actions (toutes les 3 h)
        │  va chercher les données FFF (jeton public, sans clé)
        ▼
  agenda.json  (fichier du dépôt, réécrit automatiquement)
        │
        ▼
  index.html  → lit agenda.json → affiche dans le design du site
```

**Avantages** : aucune clé à demander, aucun serveur/hébergement à payer, le design
ne change pas, mise à jour automatique.
**Compromis** : mise à jour toutes les ~3 h (pas à la seconde), et l'accès FFF est
non officiel (si la FFF change ses endpoints, il faudra ajuster le script).

Tant que le robot n'a pas encore tourné, le site affiche des **données d'exemple**
(indiqué sous l'agenda). Rien n'est jamais cassé.

## Mise en route

### 1. Mettre le dossier `MNVDB/` sur GitHub
Le dépôt GitHub doit avoir **le dossier `MNVDB/` comme racine** (donc `index.html`,
`agenda.json`, `scripts/`, `.github/` à la racine du dépôt). Je peux vous aider à
créer et pousser le dépôt.

### 2. Autoriser le robot à écrire
Sur GitHub : **Settings → Actions → General → Workflow permissions →**
cochez **« Read and write permissions »**, puis Save.

### 3. Trouver les 2 identifiants FFF (une seule fois)
Le robot a besoin de savoir *quelle équipe* et *quelle poule* suivre :
- `FFF_EQUIPE_ID` — l'équipe Séniors 1 (pour le calendrier et les résultats)
- `FFF_POULE_ID` — la poule de championnat (pour le classement)

Comment les obtenir : lancez le robot une première fois **à vide** (étape 4) — il
journalise dans les logs la liste des équipes/compétitions du club (n° `551438`).
Envoyez-moi ces logs et je vous donne les deux valeurs exactes. Puis renseignez-les
dans **Settings → Secrets and variables → Actions → Variables** :
`FFF_EQUIPE_ID = …` et `FFF_POULE_ID = …`.

### 4. Lancer le robot
Onglet **Actions → « Mise à jour agenda FFF » → Run workflow**. Ensuite il tourne
tout seul toutes les 3 h. À chaque fois qu'il détecte un changement, il met à jour
`agenda.json` et le site affiche la pastille verte **« Live FFF »**.

## Fichiers concernés
| Fichier | Rôle |
|---|---|
| `agenda.json` | Les données affichées (réécrit par le robot). |
| `scripts/fetch-agenda.mjs` | Le robot : va chercher la FFF, écrit `agenda.json`. |
| `.github/workflows/agenda.yml` | Planifie le robot (toutes les 3 h + bouton manuel). |
| `index.html` | Lit `agenda.json` (`const AGENDA_API_URL = 'agenda.json'`). |

## Format de `agenda.json` (contrat)
```jsonc
{
  "live": true,
  "competition": "Séniors D1 · District de l'Essonne",
  "months": [
    { "label": "Septembre 2026", "current": true, "items": [
      { "type": "match", "day": "07", "wd": "Dim", "home": true,
        "comp": "Séniors · D1", "team": "FC MNVDB", "verb": "reçoit",
        "opp": "US Palaiseau", "time": "15:00", "venue": "Stade de Nozay" }
    ]}
  ],
  "results":   [ { "home": "FC MNVDB", "score": "3 – 1", "away": "US Longjumeau", "date": "31 mai", "out": "V" } ],
  "standings": [ { "pos": 3, "team": "FC MNVDB", "j": 18, "g": 10, "n": 5, "p": 3, "pts": 35, "me": true } ]
}
```

## Solution de secours la plus solide
Si l'accès FFF non officiel devient trop instable, l'alternative fiable reste
**LiguesDeFoot** (API gratuite pour les clubs, sur simple e-mail). Le proxy prêt à
l'emploi est fourni dans `api/agenda.js` — il suffit alors de pointer
`AGENDA_API_URL` vers ce proxy au lieu de `agenda.json`. Même design, même contrat.
