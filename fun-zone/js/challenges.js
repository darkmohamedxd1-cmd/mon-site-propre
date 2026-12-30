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

window.FZChallenges = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🛡️ Cyber Challenges <span class="fz-count">6 défis</span></h2>
        <div class="fz-grid">
          <div class="fz-card">
            <h3>🔎 Base64</h3>
            <p>Décodez : <code>SUxZQVM=</code></p>
            <input id="ch1" class="fz-input" placeholder="Réponse">
            <button class="fz-btn" onclick="FZChallenges.checkInput('ch1','ILYAS','res1')">Valider</button>
            <p id="res1" class="fz-result"></p>
          </div>

          <div class="fz-card">
            <h3>🔐 Mot de passe faible</h3>
            <p>Quel mot de passe est le plus sûr ?</p>
            <button class="fz-btn" onclick="FZChallenges.pick('123456','res2')">123456</button>
            <button class="fz-btn" onclick="FZChallenges.pick('P@ssw0rd!2026','res2')">P@ssw0rd!2026</button>
            <p id="res2" class="fz-result"></p>
          </div>

          <div class="fz-card">
            <h3>🌐 Port critique</h3>
            <p>Quel port est le plus sensible exposé sur Internet ?</p>
            <button class="fz-btn" onclick="FZChallenges.pick('22','res3')">22 (SSH)</button>
            <button class="fz-btn" onclick="FZChallenges.pick('80','res3')">80 (HTTP)</button>
            <button class="fz-btn" onclick="FZChallenges.pick('443','res3')">443 (HTTPS)</button>
            <p id="res3" class="fz-result"></p>
          </div>

          <div class="fz-card">
            <h3>🧮 CIDR</h3>
            <p>Combien d’hôtes utilisables dans un /26 ?</p>
            <input id="ch4" class="fz-input" placeholder="Nombre">
            <button class="fz-btn" onclick="FZChallenges.checkInput('ch4','62','res4')">Valider</button>
            <p id="res4" class="fz-result"></p>
          </div>

          <div class="fz-card">
            <h3>🛡️ Pare-feu</h3>
            <p>Quelle règle est la plus sûre par défaut ?</p>
            <button class="fz-btn" onclick="FZChallenges.pick('allow','res5')">Tout autoriser</button>
            <button class="fz-btn" onclick="FZChallenges.pick('deny','res5')">Tout bloquer puis autoriser</button>
            <p id="res5" class="fz-result"></p>
          </div>

          <div class="fz-card">
            <h3>📡 DNS</h3>
            <p>Quel type d’enregistrement associe un nom à une IPv4 ?</p>
            <button class="fz-btn" onclick="FZChallenges.pick('A','res6')">A</button>
            <button class="fz-btn" onclick="FZChallenges.pick('AAAA','res6')">AAAA</button>
            <button class="fz-btn" onclick="FZChallenges.pick('MX','res6')">MX</button>
            <p id="res6" class="fz-result"></p>
          </div>
        </div>
      </div>
    `;
  },

  checkInput(inputId, expected, resId) {
    const el = document.getElementById(inputId);
    const res = document.getElementById(resId);
    if (!el || !res) return;
    if (el.value.trim().toUpperCase() === expected.toUpperCase()) {
      res.textContent = '✅ Correct !';
      res.className = 'fz-result ok';
    } else {
      res.textContent = '❌ Mauvaise réponse.';
      res.className = 'fz-result err';
    }
  },

  pick(val, resId) {
    const res = document.getElementById(resId);
    if (!res) return;
    const good = {
      res2: 'P@ssw0rd!2026',
      res3: '22',
      res5: 'deny',
      res6: 'A'
    }[resId];
    if (val === good) {
      res.textContent = '✅ Bonne réponse !';
      res.className = 'fz-result ok';
    } else {
      res.textContent = '❌ Mauvaise réponse.';
      res.className = 'fz-result err';
    }
  }
};