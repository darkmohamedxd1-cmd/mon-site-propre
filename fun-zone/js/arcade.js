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

window.FZArcade = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎮 Arcade Games</h2>
        <div class="fz-card">
          <h3>⚡ Ping Reflex</h3>
          <p>Cliquez le plus vite possible sur le bouton quand il devient vert.</p>
          <button id="reflexBtn" class="fz-btn" style="min-width:160px">Attendre...</button>
          <p id="reflexMsg" class="fz-result"></p>
        </div>
      </div>
    `;
    const btn = document.getElementById('reflexBtn');
    const msg = document.getElementById('reflexMsg');
    let ready = false, t0 = 0, timer = null;

    btn.addEventListener('click', () => {
      if (!ready) {
        if (timer) clearTimeout(timer);
        msg.textContent = 'Préparez-vous...';
        msg.className = 'fz-result';
        btn.textContent = 'Attendre...';
        btn.style.background = '';
        const delay = 1500 + Math.random() * 2000;
        timer = setTimeout(() => {
          ready = true;
          btn.textContent = 'CLIQUEZ !';
          btn.style.background = '#00ff88';
          btn.style.color = '#02040A';
          t0 = performance.now();
        }, delay);
      } else {
        const dt = Math.round(performance.now() - t0);
        msg.textContent = `⚡ Réflexe : ${dt} ms`;
        msg.className = 'fz-result ok';
        ready = false;
        btn.textContent = 'Rejouer';
        btn.style.background = '';
        btn.style.color = '';
      }
    });
  }
};