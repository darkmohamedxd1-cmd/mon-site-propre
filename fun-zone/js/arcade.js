window.FZArcade = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🎮 Arcade Games</h2>
        <div class="fz-card" style="text-align:center; padding:2rem;">
          <h3 style="font-size:1.4rem;">⚡ Ping Reflex</h3>
          <p id="reflexMsg" class="fz-result">Cliquez pour commencer.</p>
          <button id="reflexBtn" class="fz-big-btn">DÉMARRER</button>
        </div>
      </div>
    `;
    const btn = document.getElementById('reflexBtn');
    const msg = document.getElementById('reflexMsg');
    let state = 'idle';
    let t0 = 0, timer = null;
    let best = null;

    btn.addEventListener('click', () => {
      if (state === 'idle') {
        state = 'waiting';
        btn.textContent = 'PATIENTEZ...';
        btn.classList.remove('ready');
        const delay = 1500 + Math.random() * 2500;
        timer = setTimeout(() => {
          state = 'ready';
          btn.textContent = 'CLIQUEZ !';
          btn.classList.add('ready');
          t0 = performance.now();
        }, delay);
      } else if (state === 'waiting') {
        clearTimeout(timer);
        state = 'idle';
        btn.textContent = 'DÉMARRER';
        btn.classList.remove('ready');
        msg.textContent = '⏱️ Trop tôt ! Recliquez pour réessayer.';
        msg.className = 'fz-result err';
      } else if (state === 'ready') {
        const dt = Math.round(performance.now() - t0);
        state = 'idle';
        btn.textContent = 'REJOUER';
        btn.classList.remove('ready');
        if (!best || dt < best) best = dt;
        msg.innerHTML = `⚡ Temps : <strong>${dt} ms</strong> — Meilleur : <strong>${best} ms</strong>`;
        msg.className = 'fz-result ok';
      }
    });
  }
};