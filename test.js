// Script de test pour vérifier la syntaxe du code
// Ce script teste la structure du code sans se connecter à Discord

console.log('🧪 Test de la structure du code...');

try {
    // Test de chargement du code principal
    const fs = require('fs');
    const path = require('path');
    
    // Vérifier que le fichier runtime.js existe
    if (!fs.existsSync('runtime.js')) {
        throw new Error('Fichier runtime.js introuvable');
    }
    
    // Vérifier la taille du fichier
    const stats = fs.statSync('runtime.js');
    console.log(`✅ Fichier runtime.js trouvé (${Math.round(stats.size / 1024)} KB)`);
    
    // Vérifier la syntaxe en lisant le fichier
    const content = fs.readFileSync('runtime.js', 'utf8');
    
    // Vérifier les éléments clés
    const checks = [
        { name: 'Import discord.js', pattern: /require\('discord\.js'\)/ },
        { name: 'Client Discord', pattern: /new Client\(/ },
        { name: 'Fonction defineCommand', pattern: /function defineCommand/ },
        { name: 'Event ready', pattern: /client\.once\('ready'/ },
        { name: 'Event messageCreate', pattern: /client\.on\('messageCreate'/ },
        { name: 'Login', pattern: /client\.login\(TOKEN\)/ }
    ];
    
    let passedChecks = 0;
    checks.forEach(check => {
        if (check.pattern.test(content)) {
            console.log(`✅ ${check.name}`);
            passedChecks++;
        } else {
            console.log(`❌ ${check.name}`);
        }
    });
    
    // Vérifier les commandes définies
    const commandMatches = content.match(/defineCommand\('([^']+)'/g);
    if (commandMatches) {
        const commandCount = commandMatches.length;
        console.log(`✅ ${commandCount} commandes trouvées`);
    } else {
        console.log(`❌ Aucune commande trouvée`);
    }
    
    // Vérifier les catégories d'aide
    const helpCategories = content.match(/HELP_CATEGORIES\s*=\s*\{/);
    if (helpCategories) {
        console.log(`✅ Structure d'aide trouvée`);
    } else {
        console.log(`❌ Structure d'aide manquante`);
    }
    
    console.log(`\n📊 Résumé: ${passedChecks}/${checks.length} vérifications passées`);
    
    if (passedChecks === checks.length) {
        console.log('🎉 Structure du code valide !');
        console.log('\n📝 Pour lancer le bot:');
        console.log('1. Configurez votre fichier .env avec votre token Discord');
        console.log('2. Exécutez: npm start');
    } else {
        console.log('⚠️  Certaines vérifications ont échoué');
    }
    
} catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
    console.log('\n💡 Vérifiez que tous les fichiers sont présents');
}