window.FZQuiz = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>❓ IT Quiz</h2>
        <div class="fz-card"><p>Quiz technique avec score (à venir).</p></div>
      </div>
    `;
  }
};
window.FZQuiz = {
  questions: [
    { q: 'Que signifie DHCP ?', a: ['Dynamic Host Configuration Protocol', 'Digital Host Control Program', 'Data Hub Configuration'], c: 0 },
    { q: 'Quel port utilise SSH ?', a: ['21', '22', '23'], c: 1 },
    { q: 'Quelle commande liste les interfaces réseau sous Linux ?', a: ['ip a', 'ls net', 'netstat -v'], c: 0 },
    { q: 'Que fait Active Directory ?', a: ['Gérer les utilisateurs et ressources', 'Créer des VLAN', 'Surveiller le CPU'], c: 0 },
    { q: 'Quel est le rôle de Zabbix ?', a: ['Supervision', 'Firewall', 'DNS'], c: 0 },
  ],
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>❓ IT Quiz</h2>
        <div id="quizBox" class="fz-card"></div>
      </div>
    `;
    this.idx = 0;
    this.score = 0;
    this.render();
  },
  render() {
    const box = document.getElementById('quizBox');
    if (!box) return;
    if (this.idx >= this.questions.length) {
      box.innerHTML = `<h3>Score final : ${this.score}/${this.questions.length}</h3>
        <button class="fz-btn" onclick="FZQuiz.restart()">Rejouer</button>`;
      return;
    }
    const q = this.questions[this.idx];
    box.innerHTML = `
      <h3>Question ${this.idx + 1}/${this.questions.length}</h3>
      <p>${q.q}</p>
      ${q.a.map((opt, i) =>
        `<button class="fz-btn" onclick="FZQuiz.answer(${i})">${opt}</button>`
      ).join(' ')}
    `;
  },
  answer(i) {
    if (i === this.questions[this.idx].c) this.score++;
    this.idx++;
    this.render();
  },
  restart() {
    this.idx = 0;
    this.score = 0;
    this.render();
  }
};