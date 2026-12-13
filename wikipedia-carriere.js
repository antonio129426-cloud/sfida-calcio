(() => {
  'use strict';

  const WIKI_API = 'https://it.wikipedia.org/w/api.php';

  // Competizioni selezionabili dall'utente: query su Wikipedia IT + parole chiave di verifica
  const LEAGUES = [
    {
      id: 'all',
      label: 'Tutte le leghe',
      queries: [
        'calciatore italiano Serie A',
        'calciatore Serie A carriera squadre',
        'calciatore UEFA Champions League',
        'calciatore La Liga carriera'
      ],
      keywords: []
    },
    {
      id: 'serie-a',
      label: 'Serie A',
      queries: [
        'calciatore Serie A carriera squadre',
        'attaccante centrocampista difensore Serie A'
      ],
      keywords: ['serie a']
    },
    {
      id: 'serie-b',
      label: 'Serie B',
      queries: [
        'calciatore Serie B carriera squadre',
        'giocatore Serie B Italia carriera'
      ],
      keywords: ['serie b']
    },
    {
      id: 'liga',
      label: 'Liga spagnola',
      queries: [
        'calciatore Primera División carriera',
        'calciatore La Liga Spagna carriera'
      ],
      keywords: ['primera division', 'la liga', 'liga spagnola', 'real madrid', 'barcellona', 'atletico madrid', 'valencia', 'siviglia']
    },
    {
      id: 'champions',
      label: 'Champions League',
      queries: [
        'calciatore UEFA Champions League carriera',
        'calciatore Coppa dei Campioni carriera'
      ],
      keywords: ['champions league', 'coppa dei campioni']
    },
    {
      id: 'europeo',
      label: 'Europeo',
      queries: [
        'calciatore campionato europeo di calcio carriera',
        'convocato europeo calcio carriera'
      ],
      keywords: ['europeo', 'campionato europeo']
    }
  ];

  // Cache in memoria per evitare richieste doppie nella stessa sessione
  const pageCache = new Map();
  const seenTitles = new Set();

  function cleanWikiClubName(raw) {
    if (!raw) return '';
    let s = String(raw);
    // Rimuove template annidati semplici {{...}}
    for (let i = 0; i < 3; i++) {
      s = s.replace(/\{\{[^{}]*\}\}/g, ' ');
    }
    // Converte link wiki [[Pagina|Testo]] -> Testo e [[Testo]] -> Testo
    s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2');
    s = s.replace(/\[\[([^\]]+)\]\]/g, '$1');
    // Rimuove tag HTML, riferimenti <ref>...</ref>, apostrofi wiki e note
    s = s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, ' ');
    s = s.replace(/<ref[^>]*\/?>/gi, ' ');
    s = s.replace(/<[^>]+>/g, ' ');
    s = s.replace(/''+/g, '');
    s = s.replace(/&nbsp;/gi, ' ');
    s = s.replace(/\s+/g, ' ').trim();

    // Scarta voci non pertinenti o che sembrano anni/numeri
    if (!s || s.length < 2 || s.length > 48) return '';
    if (/^\d+(\s*[-–/]\s*\d+)?$/.test(s)) return '';
    if (/^(squadra|club|anni|presenze|reti|gol|totale|carriera|stagioni|giovanili)$/i.test(s)) return '';
    return s;
  }

  function extractClubsFromWikitext(wikitext, playerTitle) {
    if (!wikitext) return [];
    const clubs = [];
    const normPlayer = playerTitle.toLowerCase().replace(/\s*\([^)]*\)\s*$/, '').trim();

    // 1) Cerca righe di tabella stile carriera con || o |
    const lines = wikitext.split(/\r?\n/);
    for (const line of lines) {
      // Pattern tipico tabelle carriera su it.wiki: | 2010–2015 || [[Squadra]] || 120 (30)
      const doublePipe = line.split('||');
      if (doublePipe.length >= 2) {
        const candidate = cleanWikiClubName(doublePipe[1]);
        if (candidate && candidate.toLowerCase() !== normPlayer) {
          clubs.push(candidate);
        }
      }
    }

    // 2) Se non ci sono abbastanza club da righe ||, prova a leggere eventuali parametri club/squadre nel sinottico
    if (clubs.length < 3) {
      const paramMatches = wikitext.matchAll(/\|\s*(?:squadre|club|carriera_squadre)\d*\s*=([^\n]+)/gi);
      for (const m of paramMatches) {
        const candidate = cleanWikiClubName(m[1]);
        if (candidate && candidate.toLowerCase() !== normPlayer) {
          clubs.push(candidate);
        }
      }
    }

    // Deduplica club consecutivi identici (es. prestito/rinnovo sulla stessa riga)
    const dedup = [];
    for (const c of clubs) {
      if (!dedup.length || dedup[dedup.length - 1].toLowerCase() !== c.toLowerCase()) {
        dedup.push(c);
      }
    }
    return dedup.slice(0, 8);
  }

  async function searchCandidateTitles(leagueObj) {
    const qList = leagueObj.queries || LEAGUES[0].queries;
    const chosenQuery = qList[Math.floor(Math.random() * qList.length)];
    const offset = Math.floor(Math.random() * 60);

    const url = new URL(WIKI_API);
    url.searchParams.set('origin', '*');
    url.searchParams.set('action', 'query');
    url.searchParams.set('list', 'search');
    url.searchParams.set('srsearch', chosenQuery);
    url.searchParams.set('srnamespace', '0');
    url.searchParams.set('srlimit', '20');
    url.searchParams.set('sroffset', String(offset));
    url.searchParams.set('format', 'json');

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const hits = (data && data.query && Array.isArray(data.query.search)) ? data.query.search : [];

    return hits
      .map(h => h.title)
      .filter(t => t && !/\((stagione|allenatore|arbitro|calcio|competizione|club|società)/i.test(t));
  }

  async function fetchPlayerCareerPage(title) {
    if (pageCache.has(title)) return pageCache.get(title);

    const url = new URL(WIKI_API);
    url.searchParams.set('origin', '*');
    url.searchParams.set('action', 'query');
    url.searchParams.set('titles', title);
    url.searchParams.set('prop', 'revisions|info');
    url.searchParams.set('rvprop', 'content');
    url.searchParams.set('rvslots', 'main');
    url.searchParams.set('inprop', 'url');
    url.searchParams.set('format', 'json');

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
    const page = pages[0];
    if (!page || page.missing) return null;

    const wikitext =
      page.revisions &&
      page.revisions[0] &&
      page.revisions[0].slots &&
      page.revisions[0].slots.main &&
      page.revisions[0].slots.main['*']
        ? page.revisions[0].slots.main['*']
        : '';

    const clubs = extractClubsFromWikitext(wikitext, page.title);
    const record = {
      title: page.title,
      name: page.title.replace(/\s*\([^)]*\)\s*$/, '').trim(),
      url: page.fullurl || ('https://it.wikipedia.org/wiki/' + encodeURIComponent(page.title.replace(/ /g, '_'))),
      wikitextLower: wikitext.toLowerCase(),
      clubs
    };
    pageCache.set(title, record);
    return record;
  }

  function matchesLeague(record, leagueObj) {
    if (!record || !Array.isArray(record.clubs) || record.clubs.length < 3) return false;
    if (!leagueObj.keywords || !leagueObj.keywords.length) return true;
    return leagueObj.keywords.some(kw => record.wikitextLower.includes(kw));
  }

  function fallbackFromLocalArchive(leagueObj) {
    const pool = (window.DOMANDE && Array.isArray(window.DOMANDE.carriera)) ? window.DOMANDE.carriera : [];
    if (!pool.length) {
      return {
        name: 'Zlatan Ibrahimović',
        alt: ['ibrahimovic', 'ibra'],
        clubs: ['Malmö', 'Ajax', 'Juventus', 'Inter', 'Barcellona', 'Milan'],
        source: 'Archivio locale (fallback)',
        url: 'https://it.wikipedia.org/wiki/Zlatan_Ibrahimovi%C4%87'
      };
    }
    const item = pool[Math.floor(Math.random() * pool.length)];
    return {
      name: item.a,
      alt: item.alt || [],
      clubs: [...item.clubs],
      source: 'Archivio locale (' + leagueObj.label + ')',
      url: 'https://it.wikipedia.org/wiki/' + encodeURIComponent(item.a.replace(/ /g, '_'))
    };
  }

  /**
   * Estrae un giocatore casuale da Wikipedia in base alla lega scelta.
   * Restituisce { name, alt, clubs, source, url }.
   */
  async function getRandomPlayerCareer(leagueId = 'all', onProgress = null) {
    const leagueObj = LEAGUES.find(l => l.id === leagueId) || LEAGUES[0];

    try {
      const titles = await searchCandidateTitles(leagueObj);
      const shuffled = [...titles].sort(() => Math.random() - 0.5);

      for (let i = 0; i < Math.min(shuffled.length, 10); i++) {
        const title = shuffled[i];
        if (seenTitles.has(title) && shuffled.length > 4) continue;
        if (typeof onProgress === 'function') {
          onProgress(`Controllo su Wikipedia: ${title}...`);
        }
        const rec = await fetchPlayerCareerPage(title);
        if (matchesLeague(rec, leagueObj)) {
          seenTitles.add(rec.title);
          return {
            name: rec.name,
            alt: [],
            clubs: rec.clubs,
            source: `Wikipedia IT · ${leagueObj.label}`,
            url: rec.url
          };
        }
      }
    } catch (err) {
      console.warn('[WikipediaCarriere] Errore rete/API, uso fallback locale:', err);
    }

    return fallbackFromLocalArchive(leagueObj);
  }

  window.WikipediaCarriere = {
    LEAGUES,
    getRandomPlayerCareer
  };
})();
