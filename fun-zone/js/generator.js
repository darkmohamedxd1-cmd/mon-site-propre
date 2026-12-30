window.FZGenerator = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎲 Random Generator</h2>
        <div class="fz-card"><p>Faits et astuces aléatoires.</p></div>
      </div>
    `;
  }
};

window.FZGenerator = {
  facts: [
    'Le premier nom de domaine enregistré est symbolics.com (1985).',
    'TCP/IP a été normalisé en 1983.',
    'Le port 22 est réservé à SSH.',
    'Une IPv4 fait 32 bits, soit ~4,3 milliards d’adresses.',
    'Linux a été créé par Linus Torvalds en 1991.',
    'Un switch travaille en couche 2 OSI, un routeur en couche 3.',
    'DHCP permet d’attribuer automatiquement des adresses IP.',
    'Le DNS traduit les noms de domaine en adresses IP.',
    'HTTPS utilise TLS pour chiffrer le trafic.',
    'Un /24 contient 256 adresses, dont 254 hôtes utilisables.',
    'Un /26 contient 64 adresses, dont 62 hôtes utilisables.',
    'Le protocole ARP associe IP et adresse MAC.',
    'ICMP est utilisé par ping.',
    'VLAN permet de segmenter un réseau logiquement.',
    'OSPF est un protocole de routage dynamique.',
    'NAT traduit les adresses privées en adresse publique.',
    'Une adresse MAC est sur 48 bits (6 octets).',
    'IPv6 utilise 128 bits, soit ~3,4×10³⁸ adresses.',
    'SSH utilise le port 22 par défaut.',
    'HTTP utilise le port 80, HTTPS le 443.',
    'Le modèle OSI a 7 couches.',
    'Le modèle TCP/IP a 4 couches.',
    'Un pare-feu filtre le trafic selon des règles.',
    'Un proxy agit comme intermédiaire entre client et serveur.',
    'La commande `chmod 755` donne rwxr-xr-x.',
    'La commande `grep` recherche un motif dans du texte.',
    'Zabbix et Prometheus sont des outils de supervision.',
    'Grafana visualise les métriques sous forme de dashboards.',
    'Proxmox VE permet de virtualiser des VMs et des conteneurs LXC.',
    'Docker permet d’isoler des applications dans des conteneurs.',
  ],

  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎲 Random Generator <span class="fz-count">${this.facts.length} anecdotes</span></h2>
        <div class="fz-card">
          <p id="factOut">Cliquez pour découvrir une anecdote IT.</p>
          <button class="fz-btn" onclick="FZGenerator.next()">Nouvelle anecdote</button>
        </div>
      </div>
    `;
  },

  next() {
    const el = document.getElementById('factOut');
    if (!el) return;
    el.textContent = this.facts[Math.floor(Math.random() * this.facts.length)];
  }
};