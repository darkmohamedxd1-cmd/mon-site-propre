// Menu mobile
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// Thème clair / sombre
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.setAttribute('data-theme', saved);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  });
}

// Reveal au scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Typewriter sur le Hero (si présent)
const typeTarget = document.querySelector('.typewriter');
if (typeTarget) {
  const words = JSON.parse(typeTarget.dataset.words || '["Réseaux & Systèmes"]');
  let wordIndex = 0, charIndex = 0, deleting = false;
  const speed = 85, pause = 1600;

  function type() {
    const current = words[wordIndex];
    if (!deleting) {
      charIndex++;
      typeTarget.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, pause);
        return;
      }
    } else {
      charIndex--;
      typeTarget.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 40 : speed);
  }
  type();
}

// Barre de progression de lecture (haut de page)
const progressBar = document.createElement('div');
progressBar.className = 'reading-progress';
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
});

// Bouton Retour en haut
const backBtn = document.createElement('button');
backBtn.className = 'back-to-top';
backBtn.innerHTML = '↑';
backBtn.setAttribute('aria-label', 'Retour en haut');
document.body.appendChild(backBtn);
window.addEventListener('scroll', () => {
  backBtn.classList.toggle('visible', window.scrollY > 400);
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Filtres Projets (si présents)
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

// Lightbox Projets
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  const lbClose = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.project-thumb').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const img = link.querySelector('img');
      if (img) {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('open');
      }
    });
  });

  lbClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lightbox.classList.remove('open');
  });
}



/* =========================================================
   TERMINAL INTERACTIF
   ========================================================= */
const terminalBody = document.getElementById('terminalBody');
const termToggle = document.getElementById('termToggle');

if (terminalBody) {
  const commands = {
    whoami: [
      { out: 'Ilyas Elarj — Technicien Réseaux & Systèmes', cls: 'term-info' },
      { out: '📍 Marrakech, Maroc · Disponible à distance', cls: 'term-out' },
    ],
    ping: [
      { out: 'PING ilyas-elarj.dev (10.0.0.1): 56 data bytes', cls: 'term-out' },
      { out: '64 bytes from 10.0.0.1: icmp_seq=1 ttl=64 time=12ms', cls: 'term-ok' },
      { out: '64 bytes from 10.0.0.1: icmp_seq=2 ttl=64 time=11ms', cls: 'term-ok' },
      { out: '64 bytes from 10.0.0.1: icmp_seq=3 ttl=64 time=13ms', cls: 'term-ok' },
      { out: '3 packets transmitted, 3 received, 0% packet loss', cls: 'term-info' },
    ],
    ssh: [
      { out: 'Connecting to admin@marrakech-lab...', cls: 'term-out' },
      { out: "Welcome to Ilyas's Network Lab", cls: 'term-info' },
      { out: 'Last login: Mon Dec 29 10:42:11 2026 from 192.168.1.10', cls: 'term-out' },
    ],
    showip: [
      { out: 'Interface   IP-Address      Status   Protocol', cls: 'term-out' },
      { out: 'Gi0/0       192.168.1.1     up       up', cls: 'term-ok' },
      { out: 'Gi0/1       10.0.0.1        up       up', cls: 'term-ok' },
      { out: 'Gi0/2       172.16.0.1      up       up', cls: 'term-ok' },
    ],
    systemctl: [
      { out: '● network.service - Network Manager', cls: 'term-info' },
      { out: '   Loaded: loaded (/lib/systemd/system/network.service)', cls: 'term-out' },
      { out: '   Active: active (running) since Mon 2026-12-29 08:00:00', cls: 'term-ok' },
    ],
    skills: [
      { out: '• Cisco (Routage, Commutation, VLAN)', cls: 'term-info' },
      { out: '• Windows Server 2022 / Active Directory', cls: 'term-info' },
      { out: '• Linux (Debian/Ubuntu) & Services', cls: 'term-info' },
      { out: '• Proxmox VE / VMware ESXi', cls: 'term-info' },
      { out: '• Zabbix & Grafana (Monitoring)', cls: 'term-info' },
      { out: '• FortiGate / pfSense (Firewall)', cls: 'term-info' },
    ],
    contact: [
      { out: '📧 elarjilyass197@gmail.com', cls: 'term-ok' },
      { out: '🔗 linkedin.com/in/ilyas-elarj', cls: 'term-ok' },
      { out: '📞 0774599626', cls: 'term-out' },
    ],
    help: [
      { out: 'Commandes disponibles :', cls: 'term-info' },
      { out: '  whoami   — Qui suis-je', cls: 'term-out' },
      { out: '  ping     — Test de latence', cls: 'term-out' },
      { out: '  ssh      — Connexion au lab', cls: 'term-out' },
      { out: '  showip   — Interfaces réseau', cls: 'term-out' },
      { out: '  systemctl— Statut d’un service', cls: 'term-out' },
      { out: '  skills   — Compétences', cls: 'term-out' },
      { out: '  contact  — Coordonnées', cls: 'term-out' },
      { out: '  clear    — Nettoyer le terminal', cls: 'term-out' },
    ],
  };

  const promptText = 'ilyas@marrakech-lab:~$ ';
  let isPaused = false;

  function appendLine(html, cls = '') {
    const div = document.createElement('div');
    div.className = 'term-line ' + cls;
    div.innerHTML = html;
    terminalBody.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function printCommand(cmdName) {
    appendLine(`<span class="term-prompt">${promptText}</span><span class="term-cmd-text">${cmdName}</span>`);
  }

  function printOutputs(cmdName) {
    const outputs = commands[cmdName] || [{ out: `Command not found: ${cmdName}`, cls: 'term-warn' }];
    outputs.forEach(o => appendLine(`<span class="${o.cls}">${o.out}</span>`));
  }

  function runCommand(cmdName) {
    if (cmdName === 'clear') {
      terminalBody.innerHTML = '';
      return;
    }
    printCommand(cmdName);
    printOutputs(cmdName);
    appendPrompt();
  }

  function appendPrompt() {
    appendLine(`<span class="term-prompt">${promptText}</span><span class="term-cursor"></span>`);
  }

  // Auto-play séquentiel
  const autoSequence = ['whoami', 'ping', 'showip', 'skills', 'contact'];
  let autoIndex = 0;

  function playNext() {
    if (isPaused) return;
    if (autoIndex >= autoSequence.length) {
      autoIndex = 0;
      terminalBody.innerHTML = '';
    }
    const cmd = autoSequence[autoIndex++];
    printCommand(cmd);
    printOutputs(cmd);
    appendPrompt();
    setTimeout(playNext, 4200);
  }

  // Boutons interactifs
  document.querySelectorAll('.term-cmd').forEach(btn => {
    btn.addEventListener('click', () => {
      isPaused = true;
      if (termToggle) termToggle.textContent = '▶';
      terminalBody.innerHTML = '';
      runCommand(btn.dataset.cmd);
    });
  });

  // Pause / Reprendre
  if (termToggle) {
    termToggle.addEventListener('click', () => {
      isPaused = !isPaused;
      termToggle.textContent = isPaused ? '▶' : '⏸';
      if (!isPaused) playNext();
    });
  }

  // Démarrage au scroll
  const termObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !isPaused) {
        terminalBody.innerHTML = '';
        autoIndex = 0;
        playNext();
        termObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  termObserver.observe(terminalBody);
}


// Fallback automatique pour les icônes Simple Icons manquantes
document.querySelectorAll('.tech-logo').forEach(img => {
  img.addEventListener('error', () => {
    const name = (img.alt || 'IT').substring(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#0f172a"/>
      <text x="32" y="40" font-family="Arial,sans-serif" font-size="22"
            font-weight="700" fill="#008CFF" text-anchor="middle">${name}</text>
    </svg>`;
    img.src = 'data:image/svg+xml;base64,' + btoa(svg);
  });
});


/* Fallback automatique si une icône Simple Icons ne charge pas */
document.querySelectorAll('.tech-logo').forEach(img => {
  img.addEventListener('error', () => {
    const name = (img.alt || 'IT').substring(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#0f172a"/>
      <text x="32" y="40" font-family="Arial,sans-serif" font-size="22"
            font-weight="700" fill="#008CFF" text-anchor="middle">${name}</text>
    </svg>`;
    img.src = 'data:image/svg+xml;base64,' + btoa(svg);
  });
});