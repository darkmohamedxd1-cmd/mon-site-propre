window.FZChallenges = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🛡️ Cyber Challenges</h2>
        <div class="fz-grid">
          <div class="fz-card"><h3>🔎 Base64</h3><p>Décodez "SUxZQVM="</p></div>
          <div class="fz-card"><h3>🔐 Mot de passe</h3><p>Identifiez la faiblesse.</p></div>
          <div class="fz-card"><h3>🌐 Port risqué</h3><p>Trouvez le port mal configuré.</p></div>
        </div>
      </div>
    `;
  }
};