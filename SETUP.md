# 🚀 Guide de configuration rapide - Bot Discord Nexus

## ⚡ Configuration en 5 minutes

### 1. Créer un bot Discord

1. Allez sur [Discord Developer Portal](https://discord.com/developers/applications)
2. Cliquez sur **"New Application"**
3. Donnez un nom à votre application (ex: "Nexus Bot")
4. Dans le menu de gauche, cliquez sur **"Bot"**
5. Cliquez sur **"Add Bot"**
6. **IMPORTANT** : Copiez le **Token** (cliquez sur "Reset Token" si nécessaire)

### 2. Configurer les permissions

1. Toujours dans la section **"Bot"**
2. Descendez vers **"Privileged Gateway Intents"**
3. Activez **TOUS** les intents :
   - ✅ Presence Intent
   - ✅ Server Members Intent  
   - ✅ Message Content Intent

### 3. Inviter le bot sur votre serveur

1. Dans le menu de gauche, cliquez sur **"OAuth2"** → **"URL Generator"**
2. Dans **"Scopes"**, cochez **"bot"**
3. Dans **"Bot Permissions"**, cochez **"Administrator"** (recommandé)
4. Copiez l'URL générée et ouvrez-la dans votre navigateur
5. Sélectionnez votre serveur et cliquez sur **"Authorize"**

### 4. Configurer le fichier .env

1. Ouvrez le fichier `.env` dans votre éditeur
2. Remplacez `YOUR_DISCORD_BOT_TOKEN_HERE` par le token copié à l'étape 1
3. Remplacez `YOUR_DISCORD_USER_ID_HERE` par votre ID utilisateur Discord

**Comment obtenir votre ID utilisateur :**
- Activez le mode développeur dans Discord (Paramètres → Avancés → Mode développeur)
- Clic droit sur votre nom → "Copier l'identifiant"

### 5. Lancer le bot

```bash
npm start
```

## 🔧 Vérification

Si tout fonctionne, vous devriez voir :
```
Child bot ready as Nexus Bot#1234 with prefix +
```

## 🆘 Dépannage

### Erreur "TokenInvalid"
- Vérifiez que le token dans `.env` est correct
- Assurez-vous qu'il n'y a pas d'espaces avant/après

### Erreur "Missing Intents"
- Vérifiez que tous les intents sont activés dans le portail développeur

### Bot ne répond pas
- Vérifiez que le bot a les permissions **Administrator** sur votre serveur
- Testez avec `+help` dans un salon

## 📚 Premières commandes

Une fois le bot connecté, testez :
- `+help` - Menu d'aide
- `+serverinfo` - Informations du serveur
- `+secur on` - Activer la sécurité antiraid

## 🎯 Prochaines étapes

1. **Configurer l'antiraid** : `+secur max`
2. **Créer des logs** : `+autoconfiglog`
3. **Configurer les permissions** : `+set perm 1 @rôle`
4. **Créer un giveaway** : `+giveaway`

---

**Votre bot est maintenant prêt ! 🎉**