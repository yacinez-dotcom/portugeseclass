# Calçada — Português europeu, pedra a pedra

Site d'apprentissage du portugais européen (PT-PT) pour francophones, niveaux A1 à B2.
HTML / CSS / JavaScript vanilla, sans framework ni serveur : ouvrir `index.html` suffit.

## Architecture en briques

```
calcada/
├── index.html              ← charge les briques dans l'ordre
├── css/style.css           ← design (azulejos, calçada, corde manuéline)
├── js/
│   ├── config.js           ← BRIQUE 1 : niveaux + programme de grammaire
│   ├── pron.js             ← BRIQUE PRONONCIATION : API → lecture guidée
│   ├── data/
│   │   ├── a1.js           ← 16 textes (fil rouge : Marta, Rui et la famille)
│   │   ├── a2.js           ← 16 textes (souvenirs, projets, récit au passé)
│   │   ├── b1.js           ← 16 textes (opinion, actualité, culture, expressions)
│   │   └── b2.js           ← 16 textes (registres, écrit formel, oral, proverbes)
│   ├── vocab/
│   │   ├── a1_thematic.js  ← 10 thèmes, 113 mots
│   │   ├── a2_thematic.js  ← 10 thèmes, 104 mots
│   │   ├── b1_thematic.js  ← 10 thèmes, 120 mots
│   │   └── b2_thematic.js  ← 10 thèmes, 120 mots
│   └── app.js              ← BRIQUE FINALE : interface (ne connaît aucun contenu)
├── tools/
│   ├── check.js            ← contrôle des données (API, champs, doublons, programme)
│   └── overlap.js          ← mots d'un niveau déjà vus dans les niveaux précédents
├── build.py                ← assemble une page unique dans dist/ (aperçu en ligne)
└── dist/calcada.html
```

Chaque brique ne fait que déclarer une variable globale (`B2_TEXTS`, `B2_VOCAB_THEMATIC`…).
`app.js` les lit au démarrage : une brique absente ou vide ne casse rien.

## Règle absolue : strings en backticks

Toutes les valeurs des fichiers de données utilisent des backticks `` ` ``.
Les apostrophes françaises (`l'idée`) et les guillemets portugais (`«…»`) passent alors sans échappement.

## Ajouter un texte

Dans le fichier du niveau voulu (`js/data/b2.js`…), copier un bloc `T…` existant, lui donner un nouveau numéro et l'ajouter à la liste `return [T1, …];` en fin de fichier.

- `sentences` : une liste de phrases, chaque phrase une liste de blocs `{w, p, t}`.
  `x:1` marque une expression figée, `ff:1` un faux ami.
- `vocabulary` : tous les mots utiles du texte. **Le site masque automatiquement**
  ceux déjà listés dans un texte précédent du même niveau.
- `grammar.key` : identifiant du programme dans `config.js` ; le point passe en « traité » sur la page du niveau.

## Ajouter un niveau (C1, C2)

1. Ajouter l'entrée dans `LEVELS` (`config.js`).
2. Créer `js/data/c1.js` (`var C1_TEXTS`) et `js/vocab/c1_thematic.js` (`var C1_VOCAB_THEMATIC`).
3. Ajouter les deux `<script>` dans `index.html`, avant `app.js`.

## Vérifier avant de livrer

```bash
node tools/check.js B1 --guide   # contrôle des données + lecture guidée de chaque bloc
node tools/overlap.js B1         # vocabulaire déjà vu en A1 / A2
for f in js/config.js js/data/*.js js/vocab/*.js js/app.js; do node --check "$f"; done
python3 build.py
```

## Lecture guidée

`js/pron.js` convertit automatiquement l'API (champ `p`) en lecture « à la française » :
syllabe accentuée en gras, ṛ = r battu, r = r de gorge, ch / j pour le s chuintant,
ã õ ẽ ĩ ũ pour les nasales, ă = a sourd, ᵉ = e presque muet, ou = u portugais.
Pour corriger un cas particulier, ajouter un champ `g` (HTML) au bloc ou au mot.
Un bloc dont un mot composé porte deux accents (`pequeno-almoço`) prend `pw:1` pour le contrôle du nombre de mots.

## Vocabulaire nouveau

Le site masque un mot déjà listé dans un texte précédent du même niveau.
La comparaison respecte les accents : *pais* (parents) et *país* (pays) sont deux mots.
Le lecteur choisit l'affichage : masqué, lecture guidée ou API.
