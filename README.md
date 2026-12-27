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

## 🌍 Les mondes : une progression des apprentissages

Le site n'est pas une simple suite d'exercices : c'est **une progression**. Chaque monde introduit **une seule notion nouvelle**, la fait manipuler dans des exercices courts, puis la met en œuvre dans des parcours voiture. On ne franchit le monde suivant qu'une fois les 10 niveaux du monde courant validés.

### L'ordre des mondes

| Ordre | Monde | Série | Notion nouvelle | Niveaux | Code |
|---|---|---|---|---|---|
| 1 | 🖨️ Plaine des Instructions | A – Instructions | `print()`, textes entre guillemets, calculs `+ - * / ** // %`, une instruction par ligne | A1 → A10 | MONDE1 |
| — | 🧮 Atelier des opérations *(facultatif)* | O – Les opérations | priorités, parenthèses, `**`, division euclidienne `//` et `%` | O1 → O10 | MONDE2 |
| 2 | 🔁 Forêt des Boucles | B – Boucles `for` | répéter un nombre connu de fois, `range()`, indentation à 4 espaces | B1 → B10 | MONDE3 |
| 3 | 📦 Lac des Variables | C – Variables | mémoriser une valeur, la modifier, convertir un nombre en texte avec `str()` | C1 → C10 | MONDE4 |
| 4 | ⚙️ Montagne des Fonctions | D – Fonctions | `def`, `return`, paramètres, réutilisation d'un mini-programme | D1 → D10 | MONDE5 |
| 5 | 🔀 Désert des Conditions | E – Conditions | `if / elif / else`, comparaisons, `and`, `or` | E1 → E10 | MONDE6 |
| 6 | ♾️ Volcan du While | F – Boucles `while` | répéter tant que…, condition d'arrêt, compteurs et accumulateurs | F1 → F10 | MONDE7 |

Chaque monde rapporte **100 XP** (10 niveaux × 10 XP), soit **800 XP** pour l'ensemble du site.

### L'intérieur d'un monde

Tous les mondes suivent la même structure :

- **un cours** (bouton *📘 Cours de la série*) : quelques points courts, avec exemples à exécuter ;
- **des niveaux d'application**, qui introduisent la notion pas à pas ;
- **3 niveaux ★ de renforcement**, qui demandent de combiner ce que le monde vient d'apprendre ;
- **des parcours voiture** répartis dans les niveaux, pour exécuter la notion dans une situation concrète ;
- **des coups de pouce** 💡, qui apparaissent après 2 essais ratés ;
- **un programme à trous** 🧩, qui apparaît après 4 essais ratés — et qui n'est accessible qu'après avoir corrigé 3 petits programmes comportant une erreur.

### Les contrôles de la voiture arrivent au fil des mondes

La voiture n'est pas équipée de toutes ses commandes dès le départ : chaque commande est introduite dans un monde précis, et la fiche *Contrôles de la voiture* n'affiche que celles déjà rencontrées.

| Commande | Introduite au niveau | Monde |
|---|---|---|
| `avancer()` / `avancer(k)` | A4 | 🖨️ Plaine des Instructions |
| `tourner_droite()` / `tourner_gauche()` | A5 | 🖨️ Plaine des Instructions |
| `ramasser()` | B3 | 🔁 Forêt des Boucles |
| `devant_libre()` | E4 | 🔀 Désert des Conditions |
| `sur_etoile()` | F3 | ♾️ Volcan du While |
| `sur_drapeau()` | F5 | ♾️ Volcan du While |

Un niveau voiture est validé quand la voiture est sur le drapeau 🏁 **et** que toutes les étoiles ⭐ ont été ramassées ; heurter un mur ou sortir de la grille fait échouer le programme.

### Règles de déblocage

- un monde s'ouvre lorsque les **10 niveaux du monde précédent** sont validés ;
- l'**Atelier des opérations** est facultatif : il s'ouvre dès le niveau **A3**, et son contenu n'est pas obligatoire pour avancer dans l'aventure ;
- un **code de monde** débloque un seul monde à l'avance ;
- le **code professeur** débloque l'ensemble du site et affiche la liste des codes ;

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
