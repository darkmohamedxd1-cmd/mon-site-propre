window.FZLinux = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🐧 Linux Command Lab</h2>
        <p>Apprenez les commandes Linux (simulation).</p>
      </div>
    `;
  }
};

window.FZLinux = {
  commands: [
    // Navigation & fichiers
    { c: 'ls', d: 'Lister le contenu d’un dossier.' },
    { c: 'ls -la', d: 'Lister tous les fichiers (cachés inclus) avec détails.' },
    { c: 'ls -lh', d: 'Lister avec tailles lisibles (Ko, Mo, Go).' },
    { c: 'cd', d: 'Changer de dossier.' },
    { c: 'cd ..', d: 'Remonter au dossier parent.' },
    { c: 'cd ~', d: 'Aller dans le dossier personnel.' },
    { c: 'cd -', d: 'Revenir au dossier précédent.' },
    { c: 'pwd', d: 'Afficher le chemin courant.' },
    { c: 'tree', d: 'Afficher l’arborescence des dossiers.' },
    { c: 'mkdir', d: 'Créer un dossier.' },
    { c: 'mkdir -p', d: 'Créer un dossier et ses parents.' },
    { c: 'rmdir', d: 'Supprimer un dossier vide.' },
    { c: 'rm', d: 'Supprimer un fichier.' },
    { c: 'rm -rf', d: 'Supprimer récursivement (attention).' },
    { c: 'cp', d: 'Copier un fichier.' },
    { c: 'cp -r', d: 'Copier un dossier récursivement.' },
    { c: 'mv', d: 'Déplacer ou renommer un fichier.' },
    { c: 'touch', d: 'Créer un fichier vide ou mettre à jour sa date.' },
    { c: 'ln -s', d: 'Créer un lien symbolique.' },
    { c: 'find', d: 'Rechercher des fichiers dans une arborescence.' },
    { c: 'locate', d: 'Recherche rapide via base de données.' },
    { c: 'which', d: 'Afficher le chemin d’un exécutable.' },
    { c: 'whereis', d: 'Localiser binaire, source et manuel.' },
    { c: 'file', d: 'Identifier le type d’un fichier.' },
    { c: 'stat', d: 'Afficher les métadonnées d’un fichier.' },
    { c: 'du', d: 'Afficher la taille des dossiers.' },
    { c: 'du -sh', d: 'Taille totale lisible d’un dossier.' },
    { c: 'df -h', d: 'Afficher l’espace disque par partition.' },
    { c: 'mount', d: 'Afficher ou monter des systèmes de fichiers.' },
    { c: 'umount', d: 'Démonter un système de fichiers.' },
    { c: 'lsblk', d: 'Lister les périphériques de stockage.' },
    { c: 'fdisk -l', d: 'Lister les partitions disque.' },

    // Contenu & texte
    { c: 'cat', d: 'Afficher le contenu d’un fichier.' },
    { c: 'tac', d: 'Afficher un fichier à l’envers.' },
    { c: 'less', d: 'Parcourir un fichier page par page.' },
    { c: 'more', d: 'Parcourir un fichier (basique).' },
    { c: 'head', d: 'Afficher les premières lignes.' },
    { c: 'tail', d: 'Afficher les dernières lignes.' },
    { c: 'tail -f', d: 'Suivre l’ajout de lignes (logs).' },
    { c: 'wc', d: 'Compter lignes, mots, caractères.' },
    { c: 'grep', d: 'Rechercher un motif dans un texte.' },
    { c: 'grep -r', d: 'Recherche récursive dans un dossier.' },
    { c: 'sed', d: 'Éditer/remplacer du texte en flux.' },
    { c: 'awk', d: 'Traiter et extraire des colonnes.' },
    { c: 'cut', d: 'Extraire des champs/colonnes.' },
    { c: 'sort', d: 'Trier les lignes.' },
    { c: 'uniq', d: 'Supprimer les doublons adjacents.' },
    { c: 'diff', d: 'Comparer deux fichiers.' },
    { c: 'tee', d: 'Écrire la sortie à l’écran et dans un fichier.' },
    { c: 'xargs', d: 'Construire des commandes à partir d’entrées.' },
    { c: 'nl', d: 'Numéroter les lignes d’un fichier.' },
    { c: 'strings', d: 'Extraire les chaînes lisibles d’un binaire.' },
    { c: 'tr', d: 'Remplacer ou supprimer des caractères.' },

    // Permissions & utilisateurs
    { c: 'chmod', d: 'Modifier les permissions.' },
    { c: 'chmod 755', d: 'Permissions rwxr-xr-x.' },
    { c: 'chown', d: 'Changer le propriétaire.' },
    { c: 'chgrp', d: 'Changer le groupe.' },
    { c: 'umask', d: 'Afficher/définir le masque de création.' },
    { c: 'id', d: 'Afficher UID/GID de l’utilisateur.' },
    { c: 'whoami', d: 'Afficher l’utilisateur courant.' },
    { c: 'who', d: 'Lister les utilisateurs connectés.' },
    { c: 'w', d: 'Afficher qui est connecté et ce qu’il fait.' },
    { c: 'last', d: 'Historique des connexions.' },
    { c: 'su', d: 'Changer d’utilisateur.' },
    { c: 'sudo', d: 'Exécuter une commande en administrateur.' },
    { c: 'passwd', d: 'Changer le mot de passe.' },
    { c: 'useradd', d: 'Créer un utilisateur.' },
    { c: 'usermod', d: 'Modifier un utilisateur.' },
    { c: 'userdel', d: 'Supprimer un utilisateur.' },
    { c: 'groupadd', d: 'Créer un groupe.' },
    { c: 'groups', d: 'Afficher les groupes d’un utilisateur.' },

    // Processus & système
    { c: 'ps aux', d: 'Lister tous les processus.' },
    { c: 'top', d: 'Surveiller les processus en temps réel.' },
    { c: 'htop', d: 'Moniteur interactif des processus.' },
    { c: 'kill', d: 'Envoyer un signal à un processus.' },
    { c: 'kill -9', d: 'Forcer l’arrêt d’un processus.' },
    { c: 'pkill', d: 'Tuer des processus par nom.' },
    { c: 'jobs', d: 'Lister les tâches en arrière-plan.' },
    { c: 'bg', d: 'Passer une tâche en arrière-plan.' },
    { c: 'fg', d: 'Ramener une tâche au premier plan.' },
    { c: 'nohup', d: 'Lancer une commande insensible au logout.' },
    { c: 'uname -a', d: 'Infos noyau et architecture.' },
    { c: 'uptime', d: 'Temps de fonctionnement et charge.' },
    { c: 'free -h', d: 'Mémoire libre/occupée.' },
    { c: 'dmesg', d: 'Messages du noyau.' },
    { c: 'lscpu', d: 'Informations CPU.' },
    { c: 'lsusb', d: 'Lister les périphériques USB.' },
    { c: 'lspci', d: 'Lister les périphériques PCI.' },

    // Réseau
    { c: 'ip a', d: 'Lister les interfaces et adresses IP.' },
    { c: 'ip r', d: 'Afficher la table de routage.' },
    { c: 'ifconfig', d: 'Afficher/configurer les interfaces (ancien).' },
    { c: 'ping', d: 'Tester la connectivité.' },
    { c: 'traceroute', d: 'Afficher le chemin des paquets.' },
    { c: 'netstat -tulnp', d: 'Lister les ports en écoute.' },
    { c: 'ss -tulnp', d: 'Lister les sockets en écoute (moderne).' },
    { c: 'dig', d: 'Interroger un serveur DNS.' },
    { c: 'nslookup', d: 'Résoudre un nom de domaine.' },
    { c: 'curl', d: 'Requête HTTP en ligne de commande.' },
    { c: 'wget', d: 'Télécharger un fichier via HTTP/FTP.' },
    { c: 'ssh', d: 'Se connecter à un serveur distant.' },
    { c: 'scp', d: 'Copier des fichiers via SSH.' },
    { c: 'rsync', d: 'Synchroniser fichiers/dossiers.' },

    // Archives & paquets
    { c: 'tar -czf', d: 'Créer une archive compressée .tar.gz.' },
    { c: 'tar -xzf', d: 'Extraire une archive .tar.gz.' },
    { c: 'zip', d: 'Créer une archive ZIP.' },
    { c: 'unzip', d: 'Extraire une archive ZIP.' },
    { c: 'apt update', d: 'Mettre à jour la liste des paquets (Debian).' },
    { c: 'apt install', d: 'Installer un paquet (Debian/Ubuntu).' },
    { c: 'yum install', d: 'Installer un paquet (RHEL/CentOS).' },
    { c: 'dnf install', d: 'Installer un paquet (Fedora/RHEL 8+).' },

    // Services & système
    { c: 'systemctl status', d: 'Afficher l’état d’un service.' },
    { c: 'systemctl start', d: 'Démarrer un service.' },
    { c: 'systemctl stop', d: 'Arrêter un service.' },
    { c: 'systemctl restart', d: 'Redémarrer un service.' },
    { c: 'systemctl enable', d: 'Activer un service au démarrage.' },
    { c: 'journalctl', d: 'Consulter les logs systemd.' },
    { c: 'crontab -e', d: 'Éditer les tâches planifiées.' },
    { c: 'crontab -l', d: 'Lister les tâches planifiées.' },
    { c: 'reboot', d: 'Redémarrer le système.' },
    { c: 'shutdown', d: 'Éteindre le système.' },
    { c: 'history', d: 'Afficher l’historique des commandes.' },
    { c: 'clear', d: 'Effacer l’écran du terminal.' },
    { c: 'man', d: 'Afficher le manuel d’une commande.' },
    { c: 'help', d: 'Aide de la commande shell.' },
  ],

  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🐧 Linux Command Lab <span class="fz-count">${this.commands.length} commandes</span></h2>
        <input id="linuxSearch" class="fz-input" placeholder="Rechercher une commande...">
        <div id="linuxGrid" class="fz-grid" style="margin-top:1rem"></div>
      </div>
    `;
    const grid = container.querySelector('#linuxGrid');
    const search = container.querySelector('#linuxSearch');

    const render = filter => {
      const list = this.commands.filter(x =>
        !filter || x.c.toLowerCase().includes(filter) || x.d.toLowerCase().includes(filter)
      );
      grid.innerHTML = list.map(l => `
        <div class="fz-card">
          <h3><code>${l.c}</code></h3>
          <p>${l.d}</p>
        </div>
      `).join('');
    };

    render('');
    search.addEventListener('input', e => render(e.target.value.trim().toLowerCase()));
  }
};