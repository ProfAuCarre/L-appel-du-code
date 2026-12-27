# 🐍 L'Appel du Code

**Apprendre Python en classe de Seconde, en s'amusant.**

👉 https://profaucarre.github.io/L-appel-du-code/

---

## ✨ Fonctionnalités

### Sept séries à débloquer
La progression est découpée en **sept séries** (Instructions, Les opérations, Boucles for, Boucles while, Conditions, Variables, Fonctions), chacune avec sa **propre ambiance visuelle sobre** pour marquer les étapes du parcours. Les niveaux sont **très progressifs** : une notion à la fois, réutilisée immédiatement.

### Une voiture à piloter avec du code
**Conduire une voiture** sur une carte (avancer(3), tourner à droite ou à gauche, aller chercher les étoiles ⭐, rejoindre le drapeau 🏁). On écrit quelques lignes de Python et **on voit tout de suite le résultat** — idéal pour apprendre les boucles.

### Des niveaux « ★ » bonus
Chaque série comporte des niveaux classiques et des **niveaux bonus (★)** pour les élèves qui avancent vite (assembler du texte, moyennes, division euclidienne, petits dessins d'étoiles…).

### Points d'expérience et score
Un système de **XP** et un **score** affichés en permanence dans l'en-tête.

### Cours et coups de pouce
Chaque série a son **rappel de cours**, et des **coups de pouce** sont disponibles niveau par niveau : on ne reste jamais bloqué longtemps. Pages dédiées : cours.html et aides.html.

### Syntaxe stricte
Le site **vérifie la syntaxe** et signale les erreurs qui piègent les débutants (indentation, guillemets, parenthèses) au lieu de laisser un message d'erreur obscur.

### Sauvegarde et reprise
- 💾 **Sauvegarder** : export de la progression dans un fichier **JSON**.
- 📂 **Charger une sauvegarde** : import du fichier pour reprendre où on s'était arrêté.

La progression est par ailleurs **conservée automatiquement dans le navigateur**.

### Accès professeur
Le bouton **🔒** (« Codes des mondes et accès professeur ») permet :
- d'entrer le **code d'un monde** pour débloquer **une seule série** (cas d'un élève qui
  rattrape, ou qui repart à un niveau précis) ;
- d'entrer le **code professeur** pour **débloquer les sept séries d'un coup** (mode
  professeur, pratique en salle de informatique).

---

## 🗂️ Structure du dépôt

    L-appel-du-code/
    ├── index.html              Page principale : séries, niveaux, console, sauvegarde
    ├── cours.html              Page des cours
    ├── aides.html              Page des aides / coups de pouce
    ├── bugs.html               Page de suivi des bugs
    ├── LICENSE                 Licence CC0-1.0
    │
    ├── css/
    │   ├── fonts.css           Polices
    │   ├── base.css            Base / mise en page / composants
    │   ├── worlds.css          Thèmes des mondes
    │   ├── ambiance.css        Ambiances visuelles par monde
    │   ├── course.css          Mise en forme des cours
    │   └── minigames.css       Mise en forme des mini-jeux
    │
    ├── fonts/                  Polices locales
    │
    ├── js/
    │   ├── vendor/skulpt.js    Moteur Python dans le navigateur (Skulpt)
    │   ├── app.js              Cœur de l'application : séries, niveaux, cours, sauvegarde
    │   ├── patch-seconde.js            Adaptations au niveau Seconde
    │   ├── patch-monde1-operations.js  Extension : opérations
    │   ├── patch-monde1-parcours.js    Extension : parcours
    │   ├── mini-jeux-types.js          Mini-jeux sur les types
    │   ├── carte-serpentin.js          Carte de progression en serpentin
    │   ├── syntaxe-stricte.js          Contrôles de syntaxe
    │   ├── theme-mondes.js             Gestion des thèmes par monde
    │   ├── ambiance.js                 Ambiances visuelles
    │   ├── cours-loader.js             Chargement des cours
    │   └── main.js                     Point d'entrée : démarrage et interface
    │
    └── tools/
        └── build-single.py     Script utilitaire

---

## 🛠️ Personnaliser

Tout le contenu est modifiable directement dans js/app.js :

- **Les codes d'accès** : en tête du fichier, PROF (code professeur) et CODES (un code par
  série).
- **Les séries et niveaux** : le tableau SERIES décrit chaque série, son cours et ses niveaux.
  Un niveau = un énoncé + une sortie attendue (ou le plan de la carte pour la voiture).
- **Les thèmes** : dans css/worlds.css et css/ambiance.css.

---

## 📄 Licence

**CC0 1.0 Universal** (Public Domain Dedication) : vous pouvez copier, modifier et réutiliser ce projet — y compris à des fins commerciales — **sans autorisation ni crédit**.

---

## 👤 Auteurs

- **Projet et contenus pédagogiques** : ProfAuCarré, réalisé avec l'aide de Claude (IA).
- **README** : rédigé avec l'aide de Qwen4.
