window.FZSysAdmin = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🖥️ SysAdmin Simulator</h2>
        <div class="fz-card"><p>Gestion simulée d'utilisateurs et de serveurs (à venir).</p></div>
      </div>
    `;
  }
};

window.FZSysAdmin = {
  users: ['admin', 'ilyas', 'guest'],
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🖥️ SysAdmin Simulator</h2>
        <div class="fz-card">
          <h3>Utilisateurs simulés</h3>
          <ul id="userList" class="fz-out"></ul>
          <input id="newUser" class="fz-input" placeholder="Nom d'utilisateur">
          <button class="fz-btn" onclick="FZSysAdmin.add()">Ajouter</button>
          <button class="fz-btn" onclick="FZSysAdmin.remove()">Supprimer le dernier</button>
        </div>
      </div>
    `;
    this.render();
  },
  render() {
    const ul = document.getElementById('userList');
    if (!ul) return;
    ul.innerHTML = this.users.map(u => `<li>👤 ${u}</li>`).join('');
  },
  add() {
    const v = document.getElementById('newUser').value.trim();
    if (v) { this.users.push(v); this.render(); document.getElementById('newUser').value = ''; }
  },
  remove() {
    if (this.users.length > 1) { this.users.pop(); this.render(); }
  }
};