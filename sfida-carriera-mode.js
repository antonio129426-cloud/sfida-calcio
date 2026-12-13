(() => {
  'use strict';

  const state = {
    container: null,
    onExit: null,
    league: 'serie-a',
    score: 0,
    round: 0,
    maxRounds: 5,
    player: null,
    revealedCount: 1,
    pointsAvailable: 0,
    statusText: 'Pronto',
    loading: false,
    roundEnded: false,
    lastGuess: '',
    feedback: '',
    feedbackKind: 'info',
    history: []
  };

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function isPlayerGuessCorrect(guess, player) {
    const g = normText(guess);
    if (!g || !player) return false;
    const target = normText(player.name);
    if (!target) return false;
    if (g === target) return true;

    const parts = target.split(' ').filter(Boolean);
    const surname = parts[parts.length - 1] || '';
    // Accetta cognome (se >= 4 caratteri) oppure corrispondenza parziale significativa
    if (surname.length >= 4 && g === surname) return true;
    if (g.length >= 5 && (target.includes(g) || g.includes(surname))) return true;

    if (Array.isArray(player.alt)) {
      return player.alt.some(a => normText(a) === g);
    }
    return false;
  }

  async function startNewRound() {
    if (!window.WikipediaCarriere || state.loading) return;
    if (state.round >= state.maxRounds) {
      state.round = 0;
      state.score = 0;
      state.history = [];
    }

    state.loading = true;
    state.round += 1;
    state.player = null;
    state.revealedCount = 1;
    state.roundEnded = false;
    state.lastGuess = '';
    state.feedback = '';
    state.statusText = 'Connessione a Wikipedia...';
    render();

    const item = await window.WikipediaCarriere.getRandomPlayerCareer(state.league, msg => {
      state.statusText = msg;
      render();
    });

    state.player = item;
    state.revealedCount = 1;
    state.pointsAvailable = Math.max(2, item.clubs.length);
    state.loading = false;
    state.statusText = `${item.source} · ${item.clubs.length} squadre trovate`;
    render();
  }

  function revealNextClub() {
    if (!state.player || state.loading || state.roundEnded) return;
    if (state.revealedCount < state.player.clubs.length) {
      state.revealedCount += 1;
      state.pointsAvailable = Math.max(1, state.player.clubs.length - state.revealedCount + 1);
      state.feedback = 'Nuova squadra rivelata!';
      state.feedbackKind = 'info';
      render();
    }
  }

  function submitGuess(rawGuess) {
    if (!state.player || state.loading || state.roundEnded) return;
    const guess = String(rawGuess || '').trim();
    state.lastGuess = guess;
    if (!guess) return;

    if (isPlayerGuessCorrect(guess, state.player)) {
      const earned = state.pointsAvailable;
      state.score += earned;
      state.roundEnded = true;
      state.revealedCount = state.player.clubs.length;
      state.feedback = `Esatto! Era ${state.player.name} (+${earned} punti).`;
      state.feedbackKind = 'ok';
      state.history.unshift({
        name: state.player.name,
        league: state.league,
        won: true,
        pts: earned
      });
    } else {
      state.feedback = `«${guess}» non è corretto. Prova ancora o rivela un'altra squadra!`;
      state.feedbackKind = 'ko';
    }
    render();
  }

  function giveUpRound() {
    if (!state.player || state.loading || state.roundEnded) return;
    state.roundEnded = true;
    state.revealedCount = state.player.clubs.length;
    state.feedback = `Passo! Il giocatore era ${state.player.name}.`;
    state.feedbackKind = 'info';
    state.history.unshift({
      name: state.player.name,
      league: state.league,
      won: false,
      pts: 0
    });
    render();
  }

  function render() {
    if (!state.container) return;
    const leagues = (window.WikipediaCarriere && window.WikipediaCarriere.LEAGUES) || [];

    const leagueButtons = leagues.map(l => `
      <button type="button" class="sc-league-btn ${state.league === l.id ? 'active' : ''}" data-league="${l.id}">
        ${l.label}
      </button>
    `).join('');

    let bodyHtml = '';
    if (state.loading) {
      bodyHtml = `<p class="mut">Ricerca giocatore su Wikipedia in corso... 🔎</p>`;
    } else if (!state.player) {
      bodyHtml = `
        <p class="mut">Seleziona la lega qui sopra e premi <strong>Pesca giocatore da Wikipedia</strong> per iniziare.</p>
        <div style="margin-top:14px">
          <button type="button" class="hub-btn" id="sc-start-btn">Pesca giocatore da Wikipedia</button>
        </div>
      `;
    } else {
      const visibleClubs = state.player.clubs.slice(0, state.revealedCount);
      const chipsHtml = visibleClubs
        .map((club, idx) => `${idx > 0 ? '<span class="sc-arrow">→</span>' : ''}<span class="sc-club-chip">${club}</span>`)
        .join('');

      const canRevealMore = !state.roundEnded && state.revealedCount < state.player.clubs.length;

      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <span>Squadre mostrate: <strong>${state.revealedCount} / ${state.player.clubs.length}</strong></span>
          <span style="color:var(--y);font-weight:800">In palio ora: ${state.pointsAvailable} pt</span>
        </div>

        <div class="sc-clubs">${chipsHtml}</div>

        ${!state.roundEnded ? `
          <form class="sc-guess-row" id="sc-guess-form">
            <input type="text" id="sc-guess-input" placeholder="Scrivi nome o cognome del giocatore..." autocomplete="off">
            <button type="submit" class="hub-btn">Indovina</button>
            <button type="button" class="hub-btn sec" id="sc-reveal-btn" ${canRevealMore ? '' : 'disabled'}>Mostra prossima squadra</button>
            <button type="button" class="hub-btn sec" id="sc-giveup-btn">Arrenditi</button>
          </form>
        ` : `
          <div class="sc-reveal">
            <div style="font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;opacity:.7">Soluzione</div>
            <div class="title">${state.player.name}</div>
            <div class="meta">Carriera completa: ${state.player.clubs.join(' → ')} · <a href="${state.player.url}" target="_blank" rel="noopener" style="color:#0b2a17;font-weight:700">Apri voce Wikipedia</a></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="hub-btn" id="sc-next-btn">${state.round >= state.maxRounds ? 'Nuova serie da 5 turni' : 'Prossimo giocatore da Wikipedia'}</button>
          </div>
        `}

        ${state.feedback ? `<p style="margin-top:12px;font-weight:700;color:${state.feedbackKind === 'ok' ? '#6ff08f' : state.feedbackKind === 'ko' ? '#ff9d9d' : 'var(--y)'}">${state.feedback}</p>` : ''}
      `;
    }

    state.container.innerHTML = `
      <div class="hub-wrap">
        <div class="sc-top">
          <button type="button" class="hub-btn sec" id="sc-back-hub">← Menu principale</button>
          <span class="sc-status">${state.statusText}</span>
          <span class="sc-status">Turno: <strong>${state.round}/${state.maxRounds}</strong> · Punteggio: <strong>${state.score}</strong></span>
        </div>

        <div class="sc-panel">
          <h2 style="font-family:var(--fd);font-style:italic;font-weight:900;text-transform:uppercase;font-size:34px;margin:0">
            Sfida Carriera <span style="color:var(--y)">Wikipedia</span>
          </h2>
          <p class="mut" style="margin:6px 0 0">Scegli una competizione e indovina il calciatore man mano che appaiono le squadre della sua carriera.</p>

          <div class="sc-league-grid">${leagueButtons}</div>
          ${bodyHtml}
        </div>
      </div>
    `;

    document.getElementById('sc-back-hub').addEventListener('click', () => {
      if (typeof state.onExit === 'function') state.onExit();
    });

    state.container.querySelectorAll('.sc-league-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.league = btn.dataset.league;
        state.player = null;
        state.roundEnded = false;
        state.feedback = '';
        render();
      });
    });

    const startBtn = document.getElementById('sc-start-btn');
    if (startBtn) startBtn.addEventListener('click', startNewRound);

    const nextBtn = document.getElementById('sc-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', startNewRound);

    const revealBtn = document.getElementById('sc-reveal-btn');
    if (revealBtn) revealBtn.addEventListener('click', revealNextClub);

    const giveupBtn = document.getElementById('sc-giveup-btn');
    if (giveupBtn) giveupBtn.addEventListener('click', giveUpRound);

    const guessForm = document.getElementById('sc-guess-form');
    if (guessForm) {
      guessForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('sc-guess-input');
        submitGuess(input ? input.value : '');
      });
      const input = document.getElementById('sc-guess-input');
      if (input && !state.loading) input.focus();
    }
  }

  function mount(targetEl, options = {}) {
    state.container = targetEl;
    state.onExit = options.onExit || null;
    render();
  }

  window.SfidaCarrieraMode = {
    mount,
    startNewRound
  };
})();
