(() => {
  'use strict';

  const HUB_EL = document.getElementById('main-hub');
  const LEGACY_EL = document.getElementById('legacy-app');
  const CARRIERA_EL = document.getElementById('carriera-app');
  const qs = new URLSearchParams(location.search);

  function hideAll() {
    HUB_EL.style.display = 'none';
    LEGACY_EL.style.display = 'none';
    CARRIERA_EL.style.display = 'none';
  }

  function showHub() {
    hideAll();
    HUB_EL.style.display = 'block';
    renderHub();
  }

  function launchSfidaPastore() {
    hideAll();
    LEGACY_EL.style.display = 'block';
    if (typeof window.SfidaPastoreBoot === 'function') {
      window.SfidaPastoreBoot();
    }
  }

  function launchSfidaCarriera() {
    hideAll();
    CARRIERA_EL.style.display = 'block';
    if (window.SfidaCarrieraMode && typeof window.SfidaCarrieraMode.mount === 'function') {
      window.SfidaCarrieraMode.mount(CARRIERA_EL, { onExit: showHub });
    }
  }

  function renderHub() {
    const qCount = typeof window.SfidaPastoreCountQuestions === 'function'
      ? window.SfidaPastoreCountQuestions()
      : 0;

    HUB_EL.innerHTML = `
      <div class="hub-wrap">
        <div class="hub-hero">
          <div class="hub-ball" aria-hidden="true">⚽</div>
          <h1 class="hub-title">Sfida <span>Calcio</span> Main</h1>
          <p class="hub-sub">Scegli cosa lanciare: il gioco originale del tuo amico oppure la nuova modalità <strong>Sfida Carriera</strong> collegata in tempo reale a Wikipedia.</p>
        </div>

        <div class="hub-grid">
          <div class="hub-card featured">
            <span class="hub-badge">Nuova Modalità · Wikipedia Live</span>
            <h2>Sfida Carriera</h2>
            <p>Scegli la lega o competizione (<strong>Serie A</strong>, <strong>Serie B</strong>, <strong>Liga spagnola</strong>, <strong>Champions League</strong>, <strong>Europeo</strong>, <strong>Tutte</strong>). Il gioco pesca giocatori casuali da Wikipedia e rivela una squadra alla volta: indovina prima che scendano i punti!</p>
            <button class="hub-btn" id="btn-launch-carriera">Lancia Sfida Carriera</button>
          </div>

          <div class="hub-card">
            <span class="hub-badge">Gioco Originale</span>
            <h2>Sfida Pastore (Locale / Online)</h2>
            <p>Avvia il motore originale del tuo amico con tutte le manche classiche e novità, archivio locale (${qCount} domande) e stanze online PeerJS.</p>
            <button class="hub-btn sec" id="btn-launch-pastore">Lancia Sfida Pastore</button>
          </div>
        </div>

        <div class="hub-arch">
          <strong>Architettura modulare:</strong>
          <code>index.html</code> (contenitori) ·
          <code>main.js</code> (router/avvio) ·
          <code>domande.js</code> + <code>sfida-pastore.js</code> (gioco originale) ·
          <code>wikipedia-carriere.js</code> (API &amp; parser Wikipedia) ·
          <code>sfida-carriera-mode.js</code> (UI e regole Sfida Carriera).
        </div>
      </div>
    `;

    document.getElementById('btn-launch-carriera').addEventListener('click', launchSfidaCarriera);
    document.getElementById('btn-launch-pastore').addEventListener('click', launchSfidaPastore);
  }

  window.SfidaMain = {
    showHub,
    launchSfidaPastore,
    launchSfidaCarriera
  };

  // Se l'utente entra con ?stanza=XXXXX (invito online di Sfida Pastore), avvia direttamente quel gioco
  if (qs.get('stanza')) {
    launchSfidaPastore();
  } else {
    showHub();
  }
})();
