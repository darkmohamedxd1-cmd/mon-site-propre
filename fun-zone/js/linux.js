window.FZLinux = {
  commands: [
    { c: 'ls', d: 'Lister le contenu d’un dossier.' },
    { c: 'ls -la', d: 'Lister tous les fichiers (cachés inclus) avec détails.' },
    { c: 'ls -lh', d: 'Lister avec tailles lisibles.' },
    { c: 'cd', d: 'Changer de dossier.' },
    { c: 'cd ..', d: 'Remonter au dossier parent.' },
    { c: 'cd ~', d: 'Aller dans le dossier personnel.' },
    { c: 'cd -', d: 'Revenir au dossier précédent.' },
    { c: 'pwd', d: 'Afficher le chemin courant.' },
    { c: 'tree', d: 'Afficher l’arborescence.' },
    { c: 'mkdir', d: 'Créer un dossier.' },
    { c: 'mkdir -p', d: 'Créer un dossier et ses parents.' },
    { c: 'rmdir', d: 'Supprimer un dossier vide.' },
    { c: 'rm', d: 'Supprimer un fichier.' },
    { c: 'rm -rf', d: 'Supprimer récursivement (attention).' },
    { c: 'cp', d: 'Copier un fichier.' },
    { c: 'cp -r', d: 'Copier un dossier récursivement.' },
    { c: 'mv', d: 'Déplacer ou renommer.' },
    { c: 'touch', d: 'Créer un fichier vide.' },
    { c: 'ln -s', d: 'Créer un lien symbolique.' },
    { c: 'find', d: 'Rechercher des fichiers.' },
    { c: 'locate', d: 'Recherche rapide via base de données.' },
    { c: 'which', d: 'Chemin d’un exécutable.' },
    { c: 'whereis', d: 'Localiser binaire, source et manuel.' },
    { c: 'file', d: 'Type d’un fichier.' },
    { c: 'stat', d: 'Métadonnées d’un fichier.' },
    { c: 'du', d: 'Taille des dossiers.' },
    { c: 'du -sh', d: 'Taille totale lisible.' },
    { c: 'df -h', d: 'Espace disque par partition.' },
    { c: 'mount', d: 'Afficher/monter des systèmes de fichiers.' },
    { c: 'umount', d: 'Démonter.' },
    { c: 'lsblk', d: 'Lister les périphériques de stockage.' },
    { c: 'fdisk -l', d: 'Lister les partitions.' },
    { c: 'cat', d: 'Afficher un fichier.' },
    { c: 'tac', d: 'Afficher à l’envers.' },
    { c: 'less', d: 'Parcourir page par page.' },
    { c: 'more', d: 'Parcourir (basique).' },
    { c: 'head', d: 'Premières lignes.' },
    { c: 'tail', d: 'Dernières lignes.' },
    { c: 'tail -f', d: 'Suivre les logs.' },
    { c: 'wc', d: 'Compter lignes/mots/caractères.' },
    { c: 'grep', d: 'Rechercher un motif.' },
    { c: 'grep -r', d: 'Recherche récursive.' },
    { c: 'sed', d: 'Éditer/remplacer en flux.' },
    { c: 'awk', d: 'Traiter des colonnes.' },
    { c: 'cut', d: 'Extraire des champs.' },
    { c: 'sort', d: 'Trier les lignes.' },
    { c: 'uniq', d: 'Supprimer les doublons adjacents.' },
    { c: 'diff', d: 'Comparer deux fichiers.' },
    { c: 'tee', d: 'Écrire écran + fichier.' },
    { c: 'xargs', d: 'Construire des commandes.' },
    { c: 'nl', d: 'Numéroter les lignes.' },
    { c: 'strings', d: 'Chaînes lisibles d’un binaire.' },
    { c: 'tr', d: 'Remplacer/supprimer des caractères.' },
    { c: 'chmod', d: 'Modifier les permissions.' },
    { c: 'chmod 755', d: 'rwxr-xr-x.' },
    { c: 'chown', d: 'Changer le propriétaire.' },
    { c: 'chgrp', d: 'Changer le groupe.' },
    { c: 'umask', d: 'Masque de création.' },
    { c: 'id', d: 'UID/GID de l’utilisateur.' },
    { c: 'whoami', d: 'Utilisateur courant.' },
    { c: 'who', d: 'Utilisateurs connectés.' },
    { c: 'w', d: 'Qui fait quoi.' },
    { c: 'last', d: 'Historique des connexions.' },
    { c: 'su', d: 'Changer d’utilisateur.' },
    { c: 'sudo', d: 'Exécuter en admin.' },
    { c: 'passwd', d: 'Changer le mot de passe.' },
    { c: 'useradd', d: 'Créer un utilisateur.' },
    { c: 'usermod', d: 'Modifier un utilisateur.' },
    { c: 'userdel', d: 'Supprimer un utilisateur.' },
    { c: 'groupadd', d: 'Créer un groupe.' },
    { c: 'groups', d: 'Groupes d’un utilisateur.' },
    { c: 'ps aux', d: 'Lister tous les processus.' },
    { c: 'top', d: 'Surveiller les processus.' },
    { c: 'htop', d: 'Moniteur interactif.' },
    { c: 'kill', d: 'Envoyer un signal.' },
    { c: 'kill -9', d: 'Forcer l’arrêt.' },
    { c: 'pkill', d: 'Tuer par nom.' },
    { c: 'jobs', d: 'Tâches en arrière-plan.' },
    { c: 'bg', d: 'Passer en arrière-plan.' },
    { c: 'fg', d: 'Ramener au premier plan.' },
    { c: 'nohup', d: 'Insensible au logout.' },
    { c: 'uname -a', d: 'Infos noyau.' },
    { c: 'uptime', d: 'Temps de fonctionnement.' },
    { c: 'free -h', d: 'Mémoire.' },
    { c: 'dmesg', d: 'Messages du noyau.' },
    { c: 'lscpu', d: 'Infos CPU.' },
    { c: 'lsusb', d: 'Périphériques USB.' },
    { c: 'lspci', d: 'Périphériques PCI.' },
    { c: 'ip a', d: 'Interfaces et IP.' },
    { c: 'ip r', d: 'Table de routage.' },
    { c: 'ifconfig', d: 'Interfaces (ancien).' },
    { c: 'ping', d: 'Tester la connectivité.' },
    { c: 'traceroute', d: 'Chemin des paquets.' },
    { c: 'netstat -tulnp', d: 'Ports en écoute.' },
    { c: 'ss -tulnp', d: 'Sockets en écoute.' },
    { c: 'dig', d: 'Interroger un serveur DNS.' },
    { c: 'nslookup', d: 'Résoudre un nom.' },
    { c: 'curl', d: 'Requête HTTP.' },
    { c: 'wget', d: 'Télécharger un fichier.' },
    { c: 'ssh', d: 'Connexion distante.' },
    { c: 'scp', d: 'Copie via SSH.' },
    { c: 'rsync', d: 'Synchronisation.' },
    { c: 'tar -czf', d: 'Créer une archive .tar.gz.' },
    { c: 'tar -xzf', d: 'Extraire .tar.gz.' },
    { c: 'zip', d: 'Créer un ZIP.' },
    { c: 'unzip', d: 'Extraire un ZIP.' },
    { c: 'apt update', d: 'MAJ liste paquets (Debian).' },
    { c: 'apt install', d: 'Installer un paquet.' },
    { c: 'yum install', d: 'Installer (RHEL/CentOS).' },
    { c: 'dnf install', d: 'Installer (Fedora/RHEL 8+).' },
    { c: 'systemctl status', d: 'État d’un service.' },
    { c: 'systemctl start', d: 'Démarrer un service.' },
    { c: 'systemctl stop', d: 'Arrêter un service.' },
    { c: 'systemctl restart', d: 'Redémarrer.' },
    { c: 'systemctl enable', d: 'Activer au démarrage.' },
    { c: 'journalctl', d: 'Logs systemd.' },
    { c: 'crontab -e', d: 'Éditer tâches planifiées.' },
    { c: 'crontab -l', d: 'Lister tâches planifiées.' },
    { c: 'reboot', d: 'Redémarrer.' },
    { c: 'shutdown', d: 'Éteindre.' },
    { c: 'history', d: 'Historique des commandes.' },
    { c: 'clear', d: 'Effacer l’écran.' },
    { c: 'man', d: 'Manuel d’une commande.' },
    { c: 'help', d: 'Aide du shell.' },
  ],

  run(cmd) {
    if (window.runCommandInTerminal) {
      window.runCommandInTerminal(cmd);
    } else {
      alert('Terminal non disponible');
    }
  },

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
        <div class="fz-card" style="cursor:pointer" onclick="FZLinux.run('${l.c}')">
          <h3><code>${l.c}</code></h3>
          <p>${l.d}</p>
          <span class="fz-tag">▶ Exécuter dans le terminal</span>
        </div>
      `).join('');
    };

    render('');
    search.addEventListener('input', e => render(e.target.value.trim().toLowerCase()));
  }
};