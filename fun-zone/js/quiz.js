window.FZQuiz = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>❓ IT Quiz</h2>
        <div class="fz-card"><p>Quiz technique avec score (à venir).</p></div>
      </div>
    `;
  }
};
window.FZQuiz = {
  questions: [
    { q: 'Que signifie DHCP ?', a: ['Dynamic Host Configuration Protocol', 'Digital Host Control Program', 'Data Hub Configuration'], c: 0 },
    { q: 'Quel port utilise SSH ?', a: ['21', '22', '23'], c: 1 },
    { q: 'Quelle commande liste les interfaces réseau sous Linux ?', a: ['ip a', 'ls net', 'netstat -v'], c: 0 },
    { q: 'Que fait Active Directory ?', a: ['Gérer utilisateurs et ressources', 'Créer des VLAN', 'Surveiller le CPU'], c: 0 },
    { q: 'Quel est le rôle de Zabbix ?', a: ['Supervision', 'Firewall', 'DNS'], c: 0 },
    { q: 'Combien d’hôtes dans un /24 ?', a: ['254', '256', '255'], c: 0 },
    { q: 'Quelle commande affiche les ports en écoute ?', a: ['ss -tulnp', 'ls -l', 'cat ports'], c: 0 },
    { q: 'Quel protocole résout les noms en IP ?', a: ['DNS', 'DHCP', 'FTP'], c: 0 },
    { q: 'Quelle est l’adresse de boucle locale ?', a: ['127.0.0.1', '10.0.0.1', '255.255.255.0'], c: 0 },
    { q: 'Quel outil supervise l’infrastructure ?', a: ['Grafana', 'Vim', 'Curl'], c: 0 },
    { q: 'Le routage se fait au niveau…', a: ['3 (réseau)', '2 (liaison)', '1 (physique)'], c: 0 },
    { q: 'Un switch travaille au niveau…', a: ['2 (liaison)', '3 (réseau)', '4 (transport)'], c: 0 },
    { q: 'Quel protocole est sécurisé ?', a: ['HTTPS', 'HTTP', 'FTP'], c: 0 },
    { q: 'Que fait la commande chmod ?', a: ['Modifier permissions', 'Créer dossier', 'Lister fichiers'], c: 0 },
    { q: 'Quel est le shell par défaut sur beaucoup de Linux ?', a: ['bash', 'cmd', 'csh'], c: 0 },
    { q: 'Quel outil gère les services modernes ?', a: ['systemctl', 'service-man', 'taskset'], c: 0 },
    { q: 'Un pare-feu filtre…', a: ['Le trafic réseau', 'Les fichiers', 'Les utilisateurs'], c: 0 },
    { q: 'Que signifie VPN ?', a: ['Virtual Private Network', 'Very Private Node', 'Virtual Public Network'], c: 0 },
    { q: 'Quelle commande recherche un fichier ?', a: ['find', 'cat', 'grep'], c: 0 },
    { q: 'Combien de bits dans une IPv4 ?', a: ['32', '64', '128'], c: 0 },
    { q: 'Combien de bits dans une IPv6 ?', a: ['128', '32', '64'], c: 0 },
    { q: 'Quel service traduit un nom en IP ?', a: ['DNS', 'SSH', 'SMTP'], c: 0 },
    { q: 'Quelle commande teste la connectivité ?', a: ['ping', 'cd', 'ls'], c: 0 },
    { q: 'Que fait mkdir ?', a: ['Créer dossier', 'Supprimer fichier', 'Afficher texte'], c: 0 },
    { q: 'Quel outil permet de surveiller les métriques ?', a: ['Prometheus', 'Vim', 'Tar'], c: 0 },
    { q: 'Que signifie pare-feu en anglais ?', a: ['Firewall', 'Filter', 'Router'], c: 0 },
    { q: 'Le port 443 correspond à…', a: ['HTTPS', 'HTTP', 'SSH'], c: 0 },
    { q: 'Le port 80 correspond à…', a: ['HTTP', 'HTTPS', 'DNS'], c: 0 },
    { q: 'Quelle commande affiche le chemin courant ?', a: ['pwd', 'ls', 'whoami'], c: 0 },
    { q: 'Que fait sudo ?', a: ['Exécuter en admin', 'Supprimer fichier', 'Redémarrer'], c: 0 },
  ],

  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>❓ IT Quiz <span class="fz-count">${this.questions.length} questions</span></h2>
        <div id="quizBox" class="fz-card"></div>
      </div>
    `;
    this.idx = 0;
    this.score = 0;
    this.render();
  },

  render() {
    const box = document.getElementById('quizBox');
    if (!box) return;
    if (this.idx >= this.questions.length) {
      box.innerHTML = `
        <h3>Score final : ${this.score}/${this.questions.length}</h3>
        <button class="fz-btn" onclick="FZQuiz.restart()">Rejouer</button>
      `;
      return;
    }
    const q = this.questions[this.idx];
    box.innerHTML = `
      <h3>Question ${this.idx + 1}/${this.questions.length}</h3>
      <p>${q.q}</p>
      ${q.a.map((opt, i) =>
        `<button class="fz-btn" style="margin:.25rem" onclick="FZQuiz.answer(${i})">${opt}</button>`
      ).join('')}
    `;
  },

  answer(i) {
    if (i === this.questions[this.idx].c) this.score++;
    this.idx++;
    this.render();
  },

  restart() {
    this.idx = 0;
    this.score = 0;
    this.render();
  }
};