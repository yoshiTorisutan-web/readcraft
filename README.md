# 📝 READCRAFT — README Generator

<div align="center">

**Générez des README professionnels pour vos projets GitHub en quelques minutes.**

![Version](https://img.shields.io/badge/version-1.0.0-3ddc84?style=flat-square)
![Licence](https://img.shields.io/badge/licence-MIT-22d3a0?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-5-e34f26?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-3-1572b6?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=flat-square)
![No deps](https://img.shields.io/badge/dépendances-aucune-5aef9a?style=flat-square)

</div>

---

## 📋 Table des matières

- [✨ Fonctionnalités](#-fonctionnalités)
- [🚀 Démarrage rapide](#-démarrage-rapide)
- [🗂️ Structure du projet](#-structure-du-projet)
- [🛠️ Architecture](#-architecture)
- [🎨 Design system](#-design-system)
- [🤝 Contribuer](#-contribuer)
- [⚖️ Licence](#-licence)

---

## ✨ Fonctionnalités

- 🖊️ **Formulaire 4 étapes** — workflow guidé : Projet → Contenu → Visuel → Liens
- 👁️ **Aperçu live** — le README se génère en temps réel dans le panneau de droite
- 💾 **Sauvegarde automatique** — localStorage avec indicateur visuel, restauration au rechargement
- 🏷️ **Badges automatiques** — shields.io intégrés (npm, GitHub stars, build status…)
- 🛠️ **Stack technique** — sélecteur visuel parmi 50+ technologies
- 📑 **Sections modulaires** — activez/désactivez chaque section (FAQ, Roadmap, Changelog, API…)
- 📊 **Statistiques live** — compteur de lignes, mots et caractères du Markdown généré
- ✅ **Task lists GFM** — rendu de `- [x]` / `- [ ]` dans l'aperçu
- 📋 **Tableaux GFM** — rendu complet avec alignement de colonnes
- 🔢 **Compteur de caractères** — sur le champ description
- ✅ **Validation de formulaire** — le nom du projet est requis avant de passer à l'étape 2
- 📱 **Mobile** — bouton d'aperçu flottant pour accéder à la preview sur petits écrans
- ⌨️ **Raccourcis clavier** — `Ctrl+S` télécharge, `Ctrl+→/←` change d'étape
- 🗑️ **Reset avec confirmation** — modale de confirmation avant effacement
- 😀 **Emojis optionnels** — titres de sections avec ou sans emojis
- 💾 **Export direct** — téléchargement `README_mon-projet.md` ou copie presse-papiers
- 🌑 **Thème terminal** — esthétique dark phosphor green, police IBM Plex
- 🔌 **Zéro dépendance** — HTML + CSS + JS vanilla, aucun framework

---

## ⌨️ Raccourcis clavier

| Raccourci | Action |
|:---|:---|
| `Ctrl + S` | Télécharger README.md |
| `Ctrl + →` | Étape suivante |
| `Ctrl + ←` | Étape précédente |
| `Échap` | Fermer la modale |

---

## 🚀 Démarrage rapide

Aucune installation requise. C'est un projet purement statique.

```bash
# Cloner le dépôt
git clone https://github.com/votre-user/readcraft.git
cd readcraft

# Ouvrir dans le navigateur
open index.html
# ou avec un serveur local
npx serve .
```

> **Note :** Le projet fonctionne directement en ouvrant `index.html` dans n'importe quel navigateur moderne. Aucun build, aucun bundler.

---

## 🗂️ Structure du projet

```
readcraft/
├── index.html          # Point d'entrée — HTML, modale, save indicator
├── css/
│   ├── variables.css   # Tokens CSS (couleurs, typo, animations)
│   ├── layout.css      # Header, panels, modal, save indicator, mobile
│   ├── components.css  # Formulaire, badges, tech chips, sections
│   └── preview.css     # Rendu Markdown, task lists, source brute
├── js/
│   ├── state.js        # État global (D), persistence localStorage, catalogues
│   ├── generator.js    # Moteur generateMd() → Markdown complet
│   ├── preview.js      # Parser MD→HTML (tables, task lists, GFM)
│   ├── navigation.js   # goStep() + validation, toast, export, stats
│   ├── steps.js        # Renderers des 4 étapes + char counter
│   └── main.js         # Init, bindings, modale, mobile toggle, raccourcis
└── README.md           # Ce fichier
```

---

## 🛠️ Architecture

### Flux de données

```
Saisie utilisateur
      │
      ▼
  [state.js]        ← D{} : source de vérité unique
      │
      ├──▶ [generator.js]   generateMd()  → string Markdown
      │
      └──▶ [preview.js]     updatePreview() → rendu HTML live
```

### Modules JS

| Fichier | Rôle |
|---|---|
| `state.js` | Objet `D` (état global), catalogues `BADGE_CATALOG`, `TECH_STACK`, `LICENSES`, `STATUSES`, `SECTION_DEFS` |
| `generator.js` | `generateMd()` — transforme `D` en Markdown complet |
| `preview.js` | `updatePreview()`, `parseMd()`, `escapeHtml()` — rendu live |
| `navigation.js` | `goStep()`, `bindLive()`, `bindNav()`, `toast()`, `downloadMd()` |
| `steps.js` | `renderStep1–4()`, `renderSectionsList()`, `renderFaqItems()` |
| `main.js` | Bindings des boutons header, appel `renderCurrentStep()` initial |

### Ordre de chargement des scripts

Les scripts sont chargés dans l'ordre suivant dans `index.html` :

```
state.js → generator.js → preview.js → navigation.js → steps.js → main.js
```

Chaque module dépend des précédents mais n'utilise pas de système de modules ES6 afin de rester compatible sans bundler.

---

## 🎨 Design system

Le projet utilise un thème **terminal phosphor green** défini entièrement via des variables CSS dans `css/variables.css`.

### Palette principale

| Variable | Valeur | Usage |
|---|---|---|
| `--bg` | `#080b09` | Fond principal |
| `--green` | `#3ddc84` | Couleur d'accent principale |
| `--green2` | `#5aef9a` | Hover / surbrillance |
| `--text` | `#d4f0dc` | Texte principal |
| `--text3` | `#4a7058` | Texte atténué / labels |
| `--red` | `#ff5f6d` | Erreurs |
| `--blue` | `#5bc8f5` | Liens |

### Typographie

- **IBM Plex Sans** — corps de texte
- **IBM Plex Mono** — labels, code, UI terminal

---

## 🤝 Contribuer

Les contributions sont les bienvenues !

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/ma-fonctionnalite`)
3. Committez vos changements (`git commit -m 'feat: Ajouter ma fonctionnalité'`)
4. Pushez sur la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

### Idées de contributions

- 🌐 Support multilingue (EN, DE, ES…)
- 🎨 Thèmes alternatifs (light mode, Dracula…)
- 💾 Sauvegarde locale (localStorage)
- 📤 Export vers GitHub Gist
- 🔍 Recherche dans la stack technique

---

## ⚖️ Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<div align="center">

Made with ❤️ · [⭐ Étoiler le projet](https://github.com/votre-user/readcraft)

</div>
