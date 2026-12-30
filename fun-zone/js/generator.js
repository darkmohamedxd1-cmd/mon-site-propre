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
    'Une adresse IPv4 comporte 32 bits, soit 4,3 milliards d’adresses.',
    'Linux a été créé par Linus Torvalds en 1991.',
    'Un switch travaille au niveau 2 (OSI), un routeur au niveau 3.',
  ],
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎲 Random Generator</h2>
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
    const f = this.facts[Math.floor(Math.random() * this.facts.length)];
    el.textContent = f;
  }
};