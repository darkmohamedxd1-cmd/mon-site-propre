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
  lessons: [
    { cmd: 'ls', desc: 'Liste les fichiers du dossier courant.' },
    { cmd: 'cd', desc: 'Change de dossier.' },
    { cmd: 'pwd', desc: 'Affiche le chemin courant.' },
    { cmd: 'cat', desc: 'Affiche le contenu d’un fichier.' },
    { cmd: 'chmod', desc: 'Change les permissions d’un fichier.' },
    { cmd: 'grep', desc: 'Recherche un motif dans un texte.' },
    { cmd: 'systemctl', desc: 'Gère les services (start/stop/status).' },
  ],
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🐧 Linux Command Lab</h2>
        <div class="fz-grid">
          ${this.lessons.map(l => `
            <div class="fz-card">
              <h3><code>${l.cmd}</code></h3>
              <p>${l.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};