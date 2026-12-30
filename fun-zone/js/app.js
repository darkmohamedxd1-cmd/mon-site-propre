(function () {
  const main = document.getElementById('fzMain');
  const navBtns = document.querySelectorAll('.fz-nav button');
  const clock = document.getElementById('fzClock');

  const modules = {
    terminal:   () => window.FZTerminal,
    challenges: () => window.FZChallenges,
    networking: () => window.FZNetworking,
    linux:      () => window.FZLinux,
    arcade:     () => window.FZArcade,
    quiz:       () => window.FZQuiz,
    generator:  () => window.FZGenerator,
  };

  function load(name) {
    main.innerHTML = '';
    const getMod = modules[name];
    const mod = getMod ? getMod() : null;
    if (!mod || typeof mod.init !== 'function') {
      main.innerHTML = `<div class="fz-module"><h2>${name}</h2><p>Module indisponible.</p></div>`;
      return;
    }
    mod.init(main);

    if (name === 'linux' && window.FZTerminal) {
      window.runCommandInTerminal = (cmd) => {
        navBtns.forEach(b => b.classList.remove('active'));
        const tBtn = document.querySelector('.fz-nav button[data-module="terminal"]');
        if (tBtn) tBtn.classList.add('active');
        load('terminal');
        setTimeout(() => {
          const input = document.getElementById('termInput');
          if (input) {
            input.value = cmd;
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
          }
        }, 60);
      };
    }
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      load(btn.dataset.module);
    });
  });

  function tick() {
    if (clock) clock.textContent = new Date().toLocaleTimeString('fr-FR', {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }
  setInterval(tick, 1000);
  tick();

  const first = document.querySelector('.fz-nav button[data-module="terminal"]');
  if (first) first.classList.add('active');
  load('terminal');

  if (window.FZEasterEggs) window.FZEasterEggs.init();
})();