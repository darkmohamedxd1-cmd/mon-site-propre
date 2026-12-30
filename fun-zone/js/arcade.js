window.FZArcade = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎮 Arcade Games</h2>
        <div class="fz-grid">
          <div class="fz-card"><h3>Ping Reflex</h3><p>Cliquez le plus vite possible.</p></div>
          <div class="fz-card"><h3>Packet Catch</h3><p>Attrapez les paquets.</p></div>
        </div>
      </div>
    `;
  }
};