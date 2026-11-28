# Formly — Formulaire de création de compte

**Formly**

🌐 [Voir le site web](https://bloommethod.github.io/validacion-formulario/)

## 📌 Description

Formly est un projet Front-End qui consiste à créer une interface moderne de création de compte, avec un formulaire interactif et une validation des données en JavaScript.

L'objectif de ce projet est de pratiquer HTML, CSS, Sass et JavaScript, tout en travaillant sur la manipulation du DOM, la gestion des événements, la validation des formulaires et l'organisation du code.

## 🚀 Fonctionnalités

- Formulaire de création de compte.
- Validation du nom obligatoire.
- Vérification du format de l'adresse e-mail.
- Vérification de la longueur minimale du mot de passe (6 caractères).
- Confirmation du mot de passe.
- Vérification en temps réel après la première validation d'un champ.
- Messages d'erreur personnalisés.
- Indicateurs visuels pour les champs valides et invalides.
- Affichage d'un message de succès lorsque tous les champs sont correctement remplis.
- Sauvegarde du nom de l'utilisateur dans `localStorage`.

## 🛠️ Technologies utilisées

- **HTML5** — Structure de la page.
- **SCSS / Sass** — Organisation des styles, variables, mixins et compilation CSS.
- **CSS3** — Mise en page et design responsive.
- **BEM** — Méthodologie de nommage des classes CSS.
- **JavaScript (ES Modules)** — Validation du formulaire, manipulation du DOM et gestion des événements.
- **LocalStorage** — Sauvegarde du nom de l'utilisateur dans le navigateur.
- **Jest** — Tests automatisés des fonctions de validation.

## 📂 Structure du projet

```text
Formly/
│
├── index.html
├── package.json
├── package-lock.json
├── jest.config.js
│
├── css/
│   ├── styles.css
│   └── styles-new.css
│
├── scss/
│   ├── abstracts/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── _index.scss
│   ├── base/
│   │   └── _reset.scss
│   ├── layout/
│   │   └── _layout.scss
│   ├── components/
│   │   ├── _brand.scss
│   │   ├── _form.scss
│   │   └── _messages.scss
│   └── styles.scss
│
├── js/
│   ├── script.js
│   ├── validation.js
│   └── validation.test.js
│
└── img/
    └── logo.jpg
```

## 💻 Installation

Cloner le dépôt :

```bash
git clone URL_DU_DEPOT
```

Accéder au dossier du projet :

```bash
cd validacion-formulario
```

Installer les dépendances :

```bash
npm install
```

## ⚙️ Commandes disponibles

**Compiler les fichiers SCSS en CSS et surveiller les modifications :**

```bash
npm run sass
```

**Exécuter les tests automatisés :**

```bash
npm test
```

## 🧪 Tests automatisés

Les tests sont réalisés avec Jest et couvrent les principales règles de validation :

- Validation du nom.
- Validation de l'adresse e-mail.
- Validation du mot de passe.
- Confirmation du mot de passe.

## 👨‍💻 Auteur

Ce projet m'a permis de mettre en place : 

- La manipulation du DOM avec JavaScript.
- L'utilisation des événements `focus`, `blur`, `input` et `submit`.
- La création de fonctions de validation réutilisables.
- La gestion des messages d'erreur dynamiques.
- L'utilisation de `localStorage`, `JSON.stringify()` et `JSON.parse()`.
- La manipulation des classes CSS avec `classList`.
- L'organisation des styles avec Sass et les partials.
- L'application de la méthodologie BEM.
- La séparation de la logique métier et de la manipulation du DOM.
- La mise en place de tests automatisés avec Jest.
