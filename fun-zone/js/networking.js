window.FZNetworking = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🌐 Networking Playground</h2>
        <div class="fz-card"><p>Simulation IP / subnetting / DNS (à venir).</p></div>
      </div>
    `;
  }
};


window.FZNetworking = {
  init(container) {
    container.innerHTML = `
      <div class="fz-module">
        <h2>🌐 Networking Playground</h2>
        <div class="fz-card">
          <h3>Subnet Calculator (simulation)</h3>
          <input id="netIp" class="fz-input" placeholder="Ex: 192.168.1.10">
          <input id="netMask" class="fz-input" placeholder="Ex: 24">
          <button class="fz-btn" onclick="FZNetworking.calc()">Calculer</button>
          <pre id="netOut" class="fz-out"></pre>
        </div>
      </div>
    `;
  },
  calc() {
    const ip = document.getElementById('netIp').value.trim();
    const mask = parseInt(document.getElementById('netMask').value.trim(), 10);
    const out = document.getElementById('netOut');
    if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip) || isNaN(mask) || mask < 0 || mask > 32) {
      out.textContent = 'IP ou masque invalide.';
      return;
    }
    const parts = ip.split('.').map(Number);
    const ipNum = (parts[0]<<24)|(parts[1]<<16)|(parts[2]<<8)|parts[3];
    const maskNum = mask === 0 ? 0 : (0xFFFFFFFF << (32 - mask)) >>> 0;
    const netNum = (ipNum & maskNum) >>> 0;
    const bcastNum = (netNum | (~maskNum)) >>> 0;
    const toIp = n => [n>>>24, (n>>>16)&255, (n>>>8)&255, n&255].join('.');
    const hosts = mask >= 31 ? 0 : Math.pow(2, 32 - mask) - 2;
    out.textContent =
      `Réseau     : ${toIp(netNum)}\n` +
      `Broadcast  : ${toIp(bcastNum)}\n` +
      `Premier    : ${toIp((netNum+1)>>>0)}\n` +
      `Dernier    : ${toIp((bcastNum-1)>>>0)}\n` +
      `Hôtes      : ${hosts}`;
  }
};