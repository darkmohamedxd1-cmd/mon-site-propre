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
        <h2>🛡️ Cyber Challenges</h2>
        <div class="fz-grid">
          <div class="fz-card">
            <h3>🔎 Base64</h3>
            <p>Décodez : <code>SUxZQVM=</code></p>
            <input id="ch1" placeholder="Votre réponse..." class="fz-input">
            <button class="fz-btn" onclick="FZChallenges.check('ch1','ILYAS','res1')">Valider</button>
            <p id="res1" class="fz-result"></p>
          </div>
          <div class="fz-card">
            <h3>🔐 Mot de passe faible</h3>
            <p>Lequel est le plus sûr ?</p>
            <button class="fz-btn" onclick="FZChallenges.check('','123456','res2')">123456</button>
            <button class="fz-btn" onclick="FZChallenges.check('','P@ssw0rd!2026','res2')">P@ssw0rd!2026</button>
            <p id="res2" class="fz-result"></p>
          </div>
          <div class="fz-card">
            <h3>🌐 Port risqué</h3>
            <p>Quel port est le plus sensible ?</p>
            <button class="fz-btn" onclick="FZChallenges.check('','22','res3')">22</button>
            <button class="fz-btn" onclick="FZChallenges.check('','80','res3')">80</button>
            <button class="fz-btn" onclick="FZChallenges.check('','443','res3')">443</button>
            <p id="res3" class="fz-result"></p>
          </div>
        </div>
      </div>
    `;
  },
  check(inputId, expected, resultId) {
    let val;
    if (inputId) {
      const el = document.getElementById(inputId);
      val = el ? el.value.trim() : '';
    } else {
      val = expected; // clic direct sur un bouton d'option
    }
    const res = document.getElementById(resultId);
    if (!res) return;

    if (inputId) {
      if (val.toUpperCase() === expected.toUpperCase()) {
        res.textContent = '✅ Correct !';
        res.className = 'fz-result ok';
      } else {
        res.textContent = '❌ Mauvaise réponse.';
        res.className = 'fz-result err';
      }
      return;
    }

    // Cas boutons : identifier la bonne réponse dans le dernier argument
    if (resultId === 'res2') {
      if (val === 'P@ssw0rd!2026') {
        res.textContent = '✅ Bon choix, mot de passe long et complexe.';
        res.className = 'fz-result ok';
      } else {
        res.textContent = '❌ Trop faible (mot de passe courant).';
        res.className = 'fz-result err';
      }
    }
    if (resultId === 'res3') {
      if (val === '22') {
        res.textContent = '✅ Port 22 (SSH) est très sensible s’il est exposé.';
        res.className = 'fz-result ok';
      } else {
        res.textContent = '❌ Ce port est aussi important mais moins critique que SSH exposé.';
        res.className = 'fz-result err';
      }
    }
  }
};