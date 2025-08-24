# 🤖 Bot Discord Nexus

Bot Discord de modération et d'administration avancé avec système antiraid sophistiqué.

## ✨ Fonctionnalités

- 🛡️ **Système antiraid avancé** avec protection contre les raids
- ⚖️ **Modération complète** : ban, kick, mute, warn, etc.
- 🎉 **Giveaways interactifs** avec interface utilisateur
- 💾 **Système de backup** pour serveurs et émojis
- 🎵 **Salons vocaux temporaires** automatiques
- 📊 **Logs complets** : modération, messages, vocal, etc.
- 🔐 **Système de permissions** par niveaux (1-6, 9)
- 🎨 **Personnalisation** : thèmes, embeds, statuts

## 🚀 Installation

1. **Cloner le projet**
   ```bash
   git clone <votre-repo>
   cd nexus-discord-bot
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   - Copier `.env.example` vers `.env`
   - Remplir `CHILD_TOKEN` avec votre token Discord
   - Remplir `CHILD_OWNER_ID` avec votre ID utilisateur

4. **Lancer le bot**
   ```bash
   npm start
   ```

## ⚙️ Configuration

### Variables d'environnement requises

```env
CHILD_TOKEN=YOUR_DISCORD_BOT_TOKEN_HERE
CHILD_OWNER_ID=YOUR_DISCORD_USER_ID_HERE
CHILD_PREFIX=+
CHILD_BOT_ID=nexus
```

### Permissions Discord requises

Le bot a besoin des permissions suivantes :
- Administrator (recommandé)
- Gérer les rôles
- Gérer les salons
- Bannir des membres
- Expulser des membres
- Gérer les messages
- Lire l'historique des messages

## 📚 Commandes principales

### 🛠️ Utilitaires
- `+help` - Menu d'aide interactif
- `+serverinfo` - Informations du serveur
- `+user @membre` - Informations d'un utilisateur
- `+snipe` - Dernier message supprimé

### 🛡️ Modération
- `+ban @membre` - Bannir un membre
- `+kick @membre` - Expulser un membre
- `+mute @membre` - Rendre un membre muet
- `+warn @membre` - Avertir un membre

### 🛡️ Antiraid
- `+secur on/off/max` - Configuration de la sécurité
- `+antitoken on/off` - Protection contre les comptes suspects
- `+wl @membre` - Ajouter à la whitelist

### 🎉 Giveaways
- `+giveaway` - Créer un giveaway interactif
- `+end giveaway <ID>` - Terminer un giveaway

## 🔧 Développement

### Scripts disponibles

```bash
npm start      # Lancer le bot
npm run dev    # Lancer en mode développement avec rechargement
```

### Structure du projet

```
nexus-discord-bot/
├── runtime.js          # Code principal du bot
├── package.json        # Dépendances et scripts
├── .env               # Variables d'environnement
├── data/              # Données persistantes (créé automatiquement)
└── README.md          # Ce fichier
```

## 🆘 Support

- **Serveur Discord** : [Lien du serveur de support]
- **Documentation** : Utilisez `+help` dans Discord
- **Issues** : [GitHub Issues]

## 📄 Licence

ISC License - Voir le fichier LICENSE pour plus de détails.

---

**Développé avec ❤️ par Nexus Support**