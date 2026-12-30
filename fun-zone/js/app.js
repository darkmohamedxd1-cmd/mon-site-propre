(function () {
  const main = document.getElementById('fzMain');
  const navBtns = document.querySelectorAll('.fz-nav button');
  const clock = document.getElementById('fzClock');

  const modules = {
    terminal: () => window.FZTerminal,
    challenges: () => window.FZChallenges,
    networking: () => window.FZNetworking,
    linux: () => window.FZLinux,
    arcade: () => window.FZArcade,
    quiz: () => window.FZQuiz,
    sysadmin: () => window.FZSysAdmin,
    generator: () => window.FZGenerator,
  };

  function load(name) {
    main.innerHTML = '';
    const mod = modules[name]?.();
    if (!mod) {
      main.innerHTML = `<div class="fz-module"><h2>${name}</h2><p>Module indisponible.</p></div>`;
      return;
    }
    mod.init(main);
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      load(btn.dataset.module);
    });
  });

  function tick() {
    if (clock) clock.textContent = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  setInterval(tick, 1000);
  tick();

  load('terminal');

  if (window.FZEasterEggs) window.FZEasterEggs.init();
})();