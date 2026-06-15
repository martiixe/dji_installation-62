# Justice Interne - Plateforme de Gestion

Plateforme complète de gestion interne pour la Justice avec système de profils, rapports SCP, messagerie et groupes de discussion.

## Caractéristiques

### Branches Organisationnelles
- **EAP** (Entité d'Actions Pendantes) - 15 grades
- **BE** (Bureau d'Enquête) - 5 grades  
- **Administratif** - 5 grades

### Fonctionnalités
- ✅ Gestion des profils avec authentification
- ✅ Système de statut (Service, Pause, Hors Service)
- ✅ Rapports détaillés (format SCP)
- ✅ Messagerie privée avec images
- ✅ Groupes de discussion
- ✅ Notifications sonores
- ✅ Galerie de photos de profil

## Structure du Projet

```
.
├── public/
│   ├── sounds/          # Fichiers audio pour notifications
│   └── logo.png
├── src/
│   ├── components/      # Composants React
│   ├── pages/          # Pages principales
│   ├── context/        # Gestion d'état
│   ├── services/       # Services API
│   ├── utils/          # Utilitaires
│   └── App.jsx
├── package.json
└── vite.config.js
```

## Installation

```bash
npm install
npm run dev
```

## Stack
- **Frontend**: React + Tailwind CSS + Vite
- **Gestion d'état**: Zustand
- **Requêtes**: Axios
- **Routing**: React Router
