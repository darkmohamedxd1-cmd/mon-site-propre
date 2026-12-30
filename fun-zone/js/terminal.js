window.FZTerminal = {
  commands: {
    help: () => 'Commandes : help, whoami, uname, date, ls, cd, pwd, cat, echo, clear, neofetch, ping, ip, ifconfig',
    whoami: () => 'ilyas',
    uname: () => 'WebLinux 1.0 (simulation)',
    date: () => new Date().toLocaleString('fr-FR'),
    pwd: () => '/home/ilyas',
    ls: () => 'home  notes.txt  projet.txt  scripts/',
    cd: () => '',
    cat: () => 'Contenu simulé du fichier.',
    echo: p => p || '',
    neofetch: () => 'OS : WebLinux\nShell : websh\nAuteur : Ilyas Elarj',
    ping: p => p ? `PING ${p} (simulation) — 64 bytes time=12ms TTL=64` : 'Usage : ping <host>',
    ip: () => 'eth0: 10.0.0.10/24 (simulation)',
    ifconfig: () => 'eth0 inet 10.0.0.10 netmask 255.255.255.0',
  },

  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>💻 Hacker Terminal</h2>
        <div class="fz-terminal" id="termOut"></div>
        <div class="fz-input-line">
          <span>ilyas@funzone:~$</span>
          <input id="termInput" autocomplete="off" spellcheck="false" placeholder="Tapez help...">
        </div>
      </div>
    `;
    const out = container.querySelector('#termOut');
    const input = container.querySelector('#termInput');

    const print = html => {
      const div = document.createElement('div');
      div.className = 'line';
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    };
    print('<span class="out">Bienvenue dans le Hacker Terminal simulé. Tapez "help".</span>');

    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const cmd = input.value.trim();
      if (!cmd) return;
      print(`<span class="prompt">ilyas@funzone:~$</span> <span class="cmd">${cmd}</span>`);
      if (cmd === 'clear') { out.innerHTML = ''; input.value = ''; return; }
      const [c, ...r] = cmd.split(/\s+/);
      const fn = this.commands[c];
      const res = fn ? fn(r.join(' ')) : `${c} : commande inconnue (simulation)`;
      if (res) print(`<span class="out">${res}</span>`);
      input.value = '';
      out.scrollTop = out.scrollHeight;
    });
    input.focus();
  }
};