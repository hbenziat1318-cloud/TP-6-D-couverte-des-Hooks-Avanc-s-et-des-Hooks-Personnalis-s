#  TP React - Hooks Avancés & Hooks Personnalisés

##  Description

Application React démontrant l'utilisation des hooks avancés avec un **design CSS sophistiqué** et des **animations modernes**. Ce TP couvre les concepts essentiels des hooks React avancés à travers des composants interactifs et visuellement impressionnants.

##  Fonctionnalités Démonstrées

###  **useReducer** - Compteur Avancé
- Gestion d'état complexe avec reducer
- Actions : incrément, décrément, reset, double
- Interface interactive avec animations

###  **useRef** - Manipulation DOM
- Focus programmatique sur les inputs
- Compteur de rendus sans re-rendu
- Manipulation directe des éléments DOM

###  **useEffect** - Effets et Nettoyage
- Timer avec setInterval/clearInterval
- Gestion propre des effets de bord
- Prévention des fuites mémoire

###  **Hook Personnalisé** - useFetch
- Récupération de données API
- Gestion des états loading/error/data
- Réutilisable et modulaire


##  Installation et Démarrage

```bash
# Cloner le repository
git clone https://github.com/hbenziat1318-cloud/TP-6-D-couverte-des-Hooks-Avanc-s-et-des-Hooks-Personnalis-s.git

# Se déplacer dans le dossier
cd TP-6-D-couverte-des-Hooks-Avanc-s-et-des-Hooks-Personnalis-s

# Installer les dépendances
npm install

# Démarrer l'application
npm start
```

L'application s'ouvrira automatiquement sur [http://localhost:3000](http://localhost:3000)

##  Structure du Projet

```
tp-hooks-avances/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Compteur.js           # useReducer - Gestion état complexe
│   │   ├── Compteur.css          # Styles du compteur
│   │   ├── FocusInput.js         # useRef - Manipulation DOM
│   │   ├── FocusInput.css        # Styles focus input
│   │   ├── CompteurRendu.js      # useRef + useEffect - Tracking rendus
│   │   ├── CompteurRendu.css     # Styles compteur rendus
│   │   ├── ListeArticles.js      # Custom Hook - Appel API
│   │   ├── ListeArticles.css     # Styles liste articles
│   │   ├── Timer.js              # useEffect - Timer avec nettoyage
│   │   └── Timer.css             # Styles timer
│   ├── hooks/
│   │   └── useFetch.js           # Hook personnalisé pour API
│   ├── App.js                    # Composant principal
│   ├── App.css                   # Styles principaux avancés
│   ├── index.js                  # Point d'entrée
│   └── index.css                 # Styles globaux et variables CSS
├── package.json
└── README.md
```

##  Objectifs Pédagogiques

-  Comprendre useReducer pour l'état complexe
-  Maîtriser useRef pour le DOM et les valeurs mutables
-  Implémenter useEffect avec nettoyage propre
-  Créer des hooks personnalisés réutilisables
-  Développer une UI moderne avec CSS avancé
-  Structurer une application React modulaire

## Démonstration


https://github.com/user-attachments/assets/467b6785-8efb-465f-8368-27a83f7bf7d1



## Encadrement & Auteur

**Réalisée par** :BENZIAT hana
<br>
**Encadré par** :Mr.LACHGAR mohammed

---

