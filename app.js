/* ==========================================================================
   Carta na Luva v1.0 — Controller & State Engine (LocalStorage: cnl_v5)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'cnl_v5';

  function resolveImg(path) {
    if (!path) return '';
    if (window.IMG_BUNDLE && window.IMG_BUNDLE[path]) return window.IMG_BUNDLE[path];
    return path;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cloneFighterState(f) {
    const cards = {};
    Object.keys(f.altar).forEach((cid) => {
      cards[cid] = Object.assign({ degree: 0, progress: 0, cracked: false, redemption: 0, purified: false, grid: null }, f.altar[cid]);
    });
    return {
      presenterNote: f.presenterNote,
      cards
    };
  }

  function defaultState() {
    const fighters = {};
    Object.keys(FIGHTERS).forEach((fid) => {
      fighters[fid] = cloneFighterState(FIGHTERS[fid]);
    });
    return {
      screen: 'select',
      fighter: 'pqd',
      altarSub: 'altar',
      deckFilter: 'all',
      selectedCard: 'toq',
      recording: false,
      revealHidden: false,
      showcaseFlipped: false,
      inspectorFlipped: false,
      flipAllGallery: false,
      flippedMap: {},
      feedback: '',
      fighters
    };
  }

  function loadState() {
    const def = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      def.screen = ['select', 'profile', 'altar'].includes(parsed.screen) ? parsed.screen : 'select';
      def.fighter = FIGHTERS[parsed.fighter] ? parsed.fighter : 'pqd';
      def.altarSub = ['altar', 'deck', 'flip'].includes(parsed.altarSub) ? parsed.altarSub : 'altar';
      def.deckFilter = parsed.deckFilter || 'all';
      def.selectedCard = DECK[parsed.selectedCard] ? parsed.selectedCard : 'toq';
      def.recording = !!parsed.recording;
      if (parsed.fighters) {
        Object.keys(FIGHTERS).forEach((fid) => {
          if (parsed.fighters[fid]) {
            if (typeof parsed.fighters[fid].presenterNote === 'string') {
              def.fighters[fid].presenterNote = parsed.fighters[fid].presenterNote;
            }
            if (parsed.fighters[fid].cards) {
              Object.keys(parsed.fighters[fid].cards).forEach((cid) => {
                if (DECK[cid]) {
                  def.fighters[fid].cards[cid] = Object.assign(
                    { degree: 0, progress: 0, cracked: false, redemption: 0, purified: false, grid: null },
                    def.fighters[fid].cards[cid] || {},
                    parsed.fighters[fid].cards[cid]
                  );
                }
              });
            }
          }
        });
      }
      return def;
    } catch (e) {
      return def;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        screen: state.screen,
        fighter: state.fighter,
        altarSub: state.altarSub,
        deckFilter: state.deckFilter,
        selectedCard: state.selectedCard,
        recording: state.recording,
        fighters: state.fighters
      }));
    } catch (e) {}
  }

  function getCardState(fid, cid) {
    const fCards = state.fighters[fid].cards;
    if (!fCards[cid]) {
      fCards[cid] = { degree: 0, progress: 0, cracked: false, redemption: 0, purified: false, grid: null };
    }
    return fCards[cid];
  }

  function getCardForFighter(fid, cid) {
    const base = DECK[cid];
    if (!base) return null;
    const alias = FIGHTERS[fid] && FIGHTERS[fid].aliases && FIGHTERS[fid].aliases[cid];
    if (!alias) return base;
    return Object.assign({}, base, alias, {
      baseName: alias.name && alias.name !== base.name ? base.name : null
    });
  }

  function isAltarUnlocked(cid, st) {
    return st.degree >= 1;
  }

  function isAltarVisible(fid, cid) {
    if (state.revealHidden) return true;
    const fCards = state.fighters[fid].cards;
    const st = getCardState(fid, cid);
    if (!st.grid) return true;
    if (st.degree >= 1 || st.purified) return true;
    const [gx, gy] = st.grid;
    return Object.keys(fCards).some((oid) => {
      const ost = fCards[oid];
      if (!ost || !ost.grid || ost.degree < 1) return false;
      return Math.abs(ost.grid[0] - gx) + Math.abs(ost.grid[1] - gy) === 1;
    });
  }

  function getAdjacentUnlockHints(fid, cid) {
    const fCards = state.fighters[fid].cards;
    const st = getCardState(fid, cid);
    if (!st.grid) return [];
    const [gx, gy] = st.grid;
    const names = [];
    Object.keys(fCards).forEach((oid) => {
      const ost = fCards[oid];
      if (!ost || !ost.grid) return;
      const oc = getCardForFighter(fid, oid);
      if (Math.abs(ost.grid[0] - gx) + Math.abs(ost.grid[1] - gy) === 1 && oc) {
        names.push(oc.num + ' · ' + oc.name);
      }
    });
    return names;
  }

  function getTierTarget(card, st) {
    if (card.category === 'positive') {
      const idx = Math.min(2, st.degree);
      return card.tiers[idx];
    }
    if (card.category === 'shadow') {
      const idx = Math.min(2, Math.max(0, st.degree === 0 ? 0 : st.degree));
      return card.tiers[idx] || card.tiers[2];
    }
    return card.featRule;
  }

  function getRankText(card, st) {
    if (card.category === 'positive') {
      if (st.degree === 0) return 'Bloqueada';
      if (st.degree === 1) return 'Grau I · Comum';
      if (st.degree === 2) return 'Grau II · Rara';
      return 'Grau III · Épica';
    }
    if (card.category === 'shadow') {
      if (st.purified) return 'Purificada';
      if (st.degree === 0) return 'Inativa';
      if (st.degree === 1) return 'Alerta I';
      if (st.degree === 2) return 'Brecha II';
      return 'Maldição III';
    }
    if (card.category === 'feat') {
      return st.degree >= 1 ? 'Épica Liberada' : 'Em Progresso';
    }
    return st.degree >= 1 ? 'Lendária Ativa' : 'Por Desbloquear';
  }

  function getBadgeHtml(card, st) {
    if (st.cracked) return '<span class="state-badge cracked">⚡ Trincada</span>';
    if (card.category === 'shadow') {
      if (st.purified) return '<span class="state-badge purified">✦ Purificada</span>';
      if (st.degree >= 1) return `<span class="state-badge rank-s">Sombra ${['', 'I', 'II', 'III'][st.degree]}</span>`;
      return '';
    }
    if (card.category === 'legendary') {
      return st.degree >= 1 ? '<span class="state-badge rank-l">★ Lendária</span>' : '';
    }
    if (card.category === 'feat') {
      return st.degree >= 1 ? '<span class="state-badge rank-3">Épica ✓</span>' : '';
    }
    if (st.degree === 1) return '<span class="state-badge rank-1">I · Comum</span>';
    if (st.degree === 2) return '<span class="state-badge rank-2">II · Rara</span>';
    if (st.degree === 3) return '<span class="state-badge rank-3">III · Épica</span>';
    return '';
  }

  function getProgressInfo(card, st) {
    if (card.category === 'positive') {
      if (st.degree >= 3) return { pct: 100, label: 'Máximo · Grau III' };
      const t = card.tiers[st.degree];
      const nextLabel = st.degree === 0 ? 'Grau I' : st.degree === 1 ? 'Grau II' : 'Grau III';
      return {
        pct: Math.min(100, Math.round((st.progress / t.req) * 100)),
        label: `${st.progress}/${t.req} p/ ${nextLabel}`
      };
    }
    if (card.category === 'shadow') {
      if (st.purified) return { pct: 0, label: 'Purificada ✦' };
      if (st.degree === 0) return { pct: 0, label: 'Sem brecha' };
      const red = st.redemption || 0;
      const req = card.redemptionReq || 2;
      return {
        pct: Math.min(100, Math.round((red / req) * 100)),
        label: `Redenção ${red}/${req}`
      };
    }
    const rule = card.featRule;
    if (st.degree >= 1) return { pct: 100, label: 'Liberada ✓' };
    return {
      pct: Math.min(100, Math.round((st.progress / rule.req) * 100)),
      label: `${st.progress} de ${rule.req}`
    };
  }

  function countFighterSummary(fid) {
    const f = FIGHTERS[fid];
    const cards = state.fighters[fid].cards;
    let positive = 0;
    let progress = 0;
    let shadow = 0;
    let cracked = 0;
    let legendary = 0;

    Object.keys(cards).forEach((cid) => {
      const card = getCardForFighter(fid, cid);
      const st = cards[cid];
      if (!card) return;
      if (st.cracked) cracked++;
      if (card.category === 'shadow') {
        if (st.degree >= 1) shadow++;
      } else if (card.category === 'legendary') {
        if (st.degree >= 1) legendary++;
        else if (st.progress > 0) progress++;
      } else {
        if (st.degree >= 1) positive++;
        else if (st.progress > 0) progress++;
      }
    });
    return { positive, progress, shadow, cracked, legendary, totalLegend: f.legendaries.length };
  }

  function renderTarotCard(card, st, options = {}) {
    const isHidden = !!options.hidden;
    const isSelected = !!options.selected;
    const extraClass = options.extraClass || '';

    if (isHidden) {
      return `
        <div class="tarot-card is-hidden ${isSelected ? 'is-selected' : ''} ${extraClass}" data-card-id="${card.id}" role="button" tabindex="0" aria-label="Arcana oculta por adjacência">
          <img src="${resolveImg(IMG_VERSO)}" alt="Verso da Arcana" />
          <div class="hidden-overlay">✦ Oculta</div>
        </div>
      `;
    }

    const catClass = `cat-${card.category}`;
    const degClass = card.category === 'positive'
      ? `deg-${st.degree}`
      : (card.category === 'feat' || card.category === 'legendary'
        ? (st.degree >= 1 ? 'unlocked deg-3' : 'deg-0')
        : (st.purified ? 'purified' : (st.degree >= 1 ? `deg-${st.degree}` : 'deg-0')));

    const badge = getBadgeHtml(card, st);
    const crit = CRITERION_META[card.criterion];
    const pg = getProgressInfo(card, st);
    const artImg = card.img ? `<img src="${resolveImg(card.img)}" alt="${esc(card.name)}" onerror="this.remove()" />` : '';
    const crackOverlay = st.cracked ? `
      <svg class="crack-svg" viewBox="0 0 120 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M98 4 L72 52 L84 68 L52 114 L62 128 L24 196" fill="none" stroke="#180e04" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
        <path d="M98 4 L72 52 L84 68 L52 114 L62 128 L24 196" fill="none" stroke="#f5b851" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    ` : '';

    return `
      <div class="tarot-card ${catClass} ${degClass} ${isSelected ? 'is-selected' : ''} ${extraClass}" data-card-id="${card.id}" role="button" tabindex="0">
        ${badge}
        ${crackOverlay}
        <div class="card-top">
          <span>${esc(card.num)}</span>
          <span class="card-crit" title="${esc(crit.label)}">${crit.icon}</span>
        </div>
        <div class="card-art">
          ${ICONS[card.svg] || ''}
          ${artImg}
        </div>
        <div class="card-name">${esc(card.name)}</div>
        <div class="card-bar"><i style="width:${pg.pct}%"></i></div>
        <div class="card-foot">${esc(pg.label)}</div>
      </div>
    `;
  }

  /* ========================================================================
     RENDERERS: TOPBAR + 3 SCREENS
     ======================================================================== */
  function renderTopbar() {
    document.body.setAttribute('data-fighter', state.screen === 'select' ? 'default' : state.fighter);
    document.body.classList.toggle('recording', !!state.recording);

    document.querySelectorAll('[data-screen-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-screen-btn') === state.screen);
    });

    const pills = document.getElementById('fighter-pills');
    pills.style.display = state.screen === 'select' ? 'none' : 'flex';
    pills.innerHTML = Object.keys(FIGHTERS).map((fid) => {
      const f = FIGHTERS[fid];
      return `<button class="fighter-pill ${state.fighter === fid ? 'active' : ''}" data-pick-fighter="${fid}">${esc(f.name)}</button>`;
    }).join('');

    const recBtn = document.getElementById('btn-recording');
    recBtn.classList.toggle('active', state.recording);
    recBtn.textContent = state.recording ? '● Modo Gravação ON' : '○ Modo Gravação';
  }

  function renderSelectScreen() {
    const el = document.getElementById('screen-select');
    const showcaseCard = DECK.toq;
    const showcaseState = { degree: 3, progress: 3, cracked: false };

    const rosterHtml = Object.keys(FIGHTERS).map((fid) => {
      const f = FIGHTERS[fid];
      const sum = countFighterSummary(fid);
      const isSelected = state.fighter === fid;
      const sampleBadge = f.sample === 'inicial'
        ? '<span class="badge-tag warn">Amostra Inicial</span>'
        : '<span class="badge-tag solid">Amostra Consolidada</span>';

      const legendBadges = f.legendaries.map((lid) => {
        const lc = getCardForFighter(fid, lid);
        const lst = getCardState(fid, lid);
        return `<span class="mini-pill legendary">${lst.degree >= 1 ? '★' : '☆'} ${esc(lc.num)} · ${esc(lc.name)}</span>`;
      }).join('');

      const shadowOrCrack = [];
      if (sum.cracked > 0) shadowOrCrack.push(`<span class="mini-pill" style="border-color:#e09a3c;color:#f3ca7e">⚡ ${sum.cracked} Trincada</span>`);
      if (sum.shadow > 0) shadowOrCrack.push(`<span class="mini-pill shadow">☠ ${sum.shadow} Sombria</span>`);

      return `
        <article class="fighter-card ${isSelected ? 'is-selected' : ''}" style="--f-accent:${f.accent}">
          <div class="fighter-portrait-wrap">
            <img src="${resolveImg(f.heroImg)}" alt="Retrato estilizado ${esc(f.name)}" />
            <div class="fighter-portrait-scrim"></div>
            <div class="fighter-top-badges">
              <span class="badge-tag">${esc(f.division.split('(')[0].trim())}</span>
              ${sampleBadge}
            </div>
            <div class="fighter-nameplate">
              <div class="fighter-theme-label">${esc(f.themeLabel)}</div>
              <h3>${esc(f.name)}</h3>
              <div class="real-name">${esc(f.fullName)} · ${esc(f.moniker)}</div>
            </div>
          </div>
          <div class="fighter-body">
            <div class="fighter-quick-stats">
              <div><span>Liberadas</span><b>${sum.positive}</b></div>
              <div><span>Em Progresso</span><b>${sum.progress}</b></div>
              <div><span>Sombrias/Risco</span><b>${sum.shadow + sum.cracked}</b></div>
            </div>
            <p class="fighter-summary">${esc(f.summary)}</p>
            <div class="fighter-legendary-list">
              ${legendBadges}
              ${shadowOrCrack.join('')}
            </div>
            <div class="fighter-actions">
              <button class="btn-primary" data-enter-fighter="${fid}" data-target-screen="profile">Perfil (FIFA)</button>
              <button data-enter-fighter="${fid}" data-target-screen="altar">Altar (Hades II)</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    el.innerHTML = `
      <section class="select-hero">
        <div>
          <p class="eyebrow">Quadro do Canal · 7º Templo Interior</p>
          <h1 class="section-title">Modo Carreira — Escolha o Atleta</h1>
          <p class="section-sub">
            Em vez de notas fixas de videogame, cada lutador evolui por <strong>dados reais em percentis</strong> (UFCStats, Tapology, BestFightOdds) e um <strong>baralho vivo de tarô</strong> onde se ganha, evolui, trinca, perde e purifica cartas luta após luta.
          </p>
          <div class="hero-metrics">
            <div class="metric-chip"><b>12</b> Arcanas Positivas (Grau I → III)</div>
            <div class="metric-chip"><b>8</b> Arcanas Sombrias (Alerta → Redenção)</div>
            <div class="metric-chip"><b>4</b> Arcanas de Feito (Épicas)</div>
            <div class="metric-chip"><b>★</b> Múltiplas Lendárias por Lutador</div>
          </div>
        </div>
        <div class="verso-showcase">
          <div class="verso-showcase-label">Verso Oficial das Arcanas (Clique para virar)</div>
          <div class="flip-scene" id="showcase-flip-trigger" title="Clique para virar entre Verso e Frente">
            <div class="flip-card ${state.showcaseFlipped ? 'is-flipped' : ''}">
              <div class="flip-face back-face">
                <img src="${resolveImg(IMG_VERSO)}" alt="Verso ornamental das Arcanas" />
              </div>
              <div class="flip-face front-face">
                ${renderTarotCard(showcaseCard, showcaseState)}
              </div>
            </div>
          </div>
          <button id="btn-flip-showcase">${state.showcaseFlipped ? 'Mostrar Verso (✦)' : 'Virar Carta em 3D'}</button>
        </div>
      </section>
      <section class="roster-grid">
        ${rosterHtml}
      </section>
    `;
  }

  function renderProfileScreen() {
    const el = document.getElementById('screen-profile');
    const f = FIGHTERS[state.fighter];
    const fState = state.fighters[state.fighter];

    const unlockedChips = Object.keys(fState.cards)
      .map((cid) => ({ card: getCardForFighter(state.fighter, cid), st: fState.cards[cid] }))
      .filter((item) => item.card && (item.st.degree >= 1 || item.st.cracked || item.st.purified))
      .sort((a, b) => {
        const score = (x) => (x.card.category === 'legendary' ? 4 : x.card.category === 'shadow' ? 3 : x.st.cracked ? 2 : 1);
        return score(b) - score(a);
      })
      .map((item) => {
        const { card, st } = item;
        const cls = st.cracked ? 'cracked' : card.category === 'shadow' ? 'shadow' : card.category === 'legendary' ? 'legendary' : '';
        return `<button class="equipped-chip ${cls}" data-jump-card="${card.id}">${esc(card.num)} · ${esc(card.name)} <small>(${esc(getRankText(card, st))})</small></button>`;
      }).join('');

    const statsHtml = f.stats.map((s) => {
      const linked = getCardForFighter(state.fighter, s.cardId);
      return `
        <div class="stat-row">
          <div class="stat-label">
            <strong>${esc(s.label)}</strong>
            <small>${esc(s.value)}</small>
          </div>
          <div class="gauge-wrap">
            <div class="gauge-track" title="Marcas verticais: 70% (Top 30% Grau I), 85% (Top 15% Grau II), 90% (Top 10% Grau III)">
              <div class="gauge-fill ${s.isLow ? 'low' : ''}" style="width:${s.pct}%"></div>
              <span class="gauge-tick" style="left:70%"></span>
              <span class="gauge-tick" style="left:85%"></span>
              <span class="gauge-tick" style="left:90%"></span>
            </div>
            <div class="gauge-meta">
              <span>${esc(s.pctLabel)}</span>
              <b>Percentil ${s.pct}</b>
            </div>
          </div>
          <button class="stat-arcana-link" data-jump-card="${s.cardId}">
            ${linked ? `${esc(linked.num)} · ${esc(linked.name)} →` : 'Ver no Altar →'}
          </button>
        </div>
      `;
    }).join('');

    const timelineHtml = f.timeline.map((t) => {
      const evs = t.events.map((ev) => `<span class="event-badge ${ev.type}">${esc(ev.text)}</span>`).join('');
      return `
        <div class="fight-entry ${t.outcome === 'loss' ? 'loss' : ''}">
          <div class="fight-top">
            <strong>${esc(t.title)}</strong>
            <span class="fight-meta">${esc(t.meta)}</span>
          </div>
          <p class="fight-notes">${esc(t.notes)}</p>
          <div class="fight-events">${evs}</div>
        </div>
      `;
    }).join('');

    const sampleAlert = f.sample === 'inicial'
      ? `<div class="sample-alert">🔒 <strong>Trava de Amostra Ativa:</strong> menos de 5 lutas ou 60 min no UFC. Cartas puramente estatísticas travam no máx. em <strong>Grau I (Comum)</strong> para evitar distorção.</div>`
      : '';

    el.innerHTML = `
      <div class="notice-bar">
        <div>
          <strong>Transparência Epistêmica:</strong> métricas ilustrativas para validação do protótipo — auditoria oficial pendente em <b>UFCStats.com</b>, <b>Tapology/Sherdog</b> e <b>BestFightOdds</b>.
        </div>
        <div class="criterion-legend">
          <span>📊 Estatística</span>
          <span>👁️ Leitura de luta</span>
          <span>⚖️ Híbrida</span>
        </div>
      </div>

      <div class="profile-layout">
        <aside class="panel">
          <div class="profile-hero-box">
            <img src="${resolveImg(f.heroImg)}" alt="${esc(f.name)}" />
            <div class="scrim"></div>
            <div class="profile-hero-meta">
              <div class="fighter-theme-label">${esc(f.themeLabel)}</div>
              <h2>${esc(f.name)}</h2>
              <div class="real-name">${esc(f.fullName)} · ${esc(f.division)}</div>
            </div>
          </div>

          <div class="bio-grid">
            <div class="bio-cell"><span>Cartel / Fase</span><b>${esc(f.record)}</b></div>
            <div class="bio-cell"><span>Base / Estilo</span><b>${esc(f.stance)}</b></div>
            <div class="bio-cell"><span>Medidas</span><b>${esc(f.measurements)}</b></div>
            <div class="bio-cell"><span>Amostra</span><b>${f.sample === 'inicial' ? 'Inicial (<5 lutas)' : 'Consolidada'}</b></div>
          </div>

          ${sampleAlert}

          <div class="panel-head" style="margin-top:4px">
            <h3>Na Luva (Ativas &amp; Alertas)</h3>
            <button data-screen-btn-inline="altar" class="btn-primary" style="padding:4px 9px;font-size:11.5px">Abrir Altar 3×4 →</button>
          </div>
          <div class="equipped-chips">
            ${unlockedChips || '<span style="color:var(--ink-muted);font-size:12px">Nenhuma carta liberada ainda.</span>'}
          </div>

          <div class="presenter-box">
            <div class="panel-head" style="margin-bottom:8px;padding-bottom:6px">
              <h3>👁️ Leitura do Apresentador</h3>
              <span>Separado das métricas</span>
            </div>
            <textarea class="presenter-note-area" id="presenter-note-input" placeholder="Anotação pessoal do Leandro para gerar debate pré-luta...">${esc(fState.presenterNote)}</textarea>
            <div class="presenter-readonly">“${esc(fState.presenterNote)}”</div>
          </div>
        </aside>

        <section class="stats-col">
          <div class="panel">
            <div class="panel-head">
              <h3>Estatísticas Reais &amp; Régua da Divisão (Estilo FIFA)</h3>
              <span>Cortes: 70% (Grau I) · 85% (Grau II) · 90% (Grau III)</span>
            </div>
            <div class="stat-list">
              ${statsHtml}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Trajetória da Carreira (Luta a Luta)</h3>
              <span>Eventos que liberam, trincam ou purificam Arcanas</span>
            </div>
            <div class="timeline">
              ${timelineHtml}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderInspector(fid) {
    const f = FIGHTERS[fid];
    const card = getCardForFighter(fid, state.selectedCard) || getCardForFighter(fid, 'toq');
    const st = getCardState(fid, card.id);
    const onAltar = !!state.fighters[fid].cards[card.id]?.grid;
    const isVisible = state.altarSub !== 'altar' || !onAltar || isAltarVisible(fid, card.id);

    const crit = CRITERION_META[card.criterion];
    const pg = getProgressInfo(card, st);

    if (!isVisible) {
      const hints = getAdjacentUnlockHints(fid, card.id);
      return `
        <div class="panel-head">
          <h3>Dossiê da Arcana</h3>
          <button class="mobile-close-inspector" id="btn-close-inspector">Fechar</button>
        </div>
        <div class="inspector-top">
          <div class="inspector-card-preview">
            ${renderTarotCard(card, st, { hidden: true })}
          </div>
          <div class="inspector-meta">
            <div class="inspector-tags">
              <span class="badge-tag">✦ Oculta por Adjacência</span>
            </div>
            <h3>Arcana ainda velada</h3>
            <p style="font-size:12.5px;color:var(--ink-muted);margin:0">
              No Altar estilo Hades II, cartas fora do foco aparecem pelo verso até você liberar uma carta vizinha ortogonal.
            </p>
          </div>
        </div>
        <div class="hysteresis-box">
          <strong>Para revelar este espaço:</strong> libere (Grau I+) uma das vizinhas:<br/>
          ${hints.length ? hints.map((h) => `• ${esc(h)}`).join('<br/>') : 'Qualquer carta ortogonal adjacente.'}
        </div>
        <div class="sim-controls sim-only">
          <button id="btn-toggle-reveal">${state.revealHidden ? 'Ocultar Cartas não Adjacentes' : 'Espiar Todas as Cartas no Altar'}</button>
        </div>
      `;
    }

    let tiersHtml = '';
    if (card.category === 'positive') {
      tiersHtml = card.tiers.map((t, idx) => {
        const tierNum = idx + 1;
        const done = st.degree >= tierNum;
        const current = st.degree === idx;
        return `
          <div class="tier-item ${done ? 'is-done' : current ? 'is-current' : ''}">
            <header>
              <span>${esc(t.label)}</span>
              <span>${done ? '✓ Cumprido' : current ? `Em curso (${st.progress}/${t.req})` : `Meta: ${t.req}`}</span>
            </header>
            <p>${esc(t.rule)}</p>
          </div>
        `;
      }).join('');
    } else if (card.category === 'shadow') {
      tiersHtml = card.tiers.map((t, idx) => {
        const tierNum = idx + 1;
        const active = !st.purified && st.degree >= tierNum;
        return `
          <div class="tier-item ${active ? 'is-shadow-active' : ''}">
            <header>
              <span>${esc(t.label)}</span>
              <span>${active ? '☠ Ativa' : 'Risco latente'}</span>
            </header>
            <p>${esc(t.rule)}</p>
          </div>
        `;
      }).join('') + `
        <div class="tier-item ${st.purified ? 'is-done' : ''}">
          <header>
            <span>✦ Caminho de Redenção</span>
            <span>${st.purified ? 'Purificada!' : `${st.redemption || 0}/${card.redemptionReq} lutas`}</span>
          </header>
          <p>${esc(card.redemptionRule)}</p>
        </div>
      `;
    } else {
      const r = card.featRule;
      tiersHtml = `
        <div class="tier-item ${st.degree >= 1 ? 'is-done' : 'is-current'}">
          <header>
            <span>${esc(r.label)}</span>
            <span>${st.degree >= 1 ? '✓ Liberada' : `${st.progress}/${r.req}`}</span>
          </header>
          <p>${esc(r.rule)}</p>
        </div>
        <div class="hysteresis-box"><strong>Vínculo / Origem:</strong> ${esc(r.prereq)}</div>
      `;
    }

    const sampleNote = f.sample === 'inicial' && card.criterion === 'stat'
      ? `<div class="sample-alert" style="margin:0">🔒 <strong>Trava de Amostra (${esc(f.name)}):</strong> métricas puramente estatísticas vão no máx. até <strong>Grau I</strong> até completar 5 lutas ou 60 min de cage.</div>`
      : '';

    let simButtons = '';
    if (card.category === 'shadow') {
      simButtons = `
        <div class="sim-row">
          <button class="btn-emerald" data-sim="redeem" ${st.degree === 0 ? 'disabled' : ''}>✦ +1 Redenção</button>
          <button class="btn-danger" data-sim="aggravate" ${st.degree >= 3 ? 'disabled' : ''}>▲ Agravar Brecha</button>
        </div>
      `;
    } else {
      simButtons = `
        <div class="sim-row">
          <button data-sim="minus">− 1 Task</button>
          <div class="sim-readout">${esc(pg.label)}</div>
          <button class="btn-primary" data-sim="plus">+ 1 Task</button>
        </div>
        <div class="sim-row">
          <button data-sim="crack" ${st.degree === 0 ? 'disabled' : ''}>${st.cracked ? '✓ Estabilizar Carta' : '⚡ Trincar (Em Risco)'}</button>
          <button class="btn-danger" data-sim="demote" ${st.degree === 0 ? 'disabled' : ''}>↓ Rebaixar Grau</button>
        </div>
      `;
    }

    return `
      <div class="panel-head">
        <h3>Dossiê da Arcana</h3>
        <button class="mobile-close-inspector" id="btn-close-inspector">Fechar</button>
      </div>

      <div class="inspector-top">
        <div class="inspector-card-preview">
          <div class="flip-scene" id="inspector-flip-trigger" title="Clique para girar entre frente e verso">
            <div class="flip-card ${state.inspectorFlipped ? 'is-flipped' : ''}">
              <div class="flip-face back-face">
                ${renderTarotCard(card, st)}
              </div>
              <div class="flip-face front-face">
                <img src="${resolveImg(IMG_VERSO)}" alt="Verso da Arcana" style="width:100%;height:100%;object-fit:cover;display:block;border:2px solid var(--accent-deep);border-radius:10px" />
              </div>
            </div>
          </div>
          <button id="btn-flip-inspector" style="width:100%;margin-top:6px;font-size:11px;padding:4px 6px">
            ${state.inspectorFlipped ? 'Ver Frente' : 'Ver Verso 3D'}
          </button>
        </div>

        <div class="inspector-meta">
          <div class="inspector-tags">
            <span class="badge-tag">${esc(card.pillar)}</span>
            <span class="badge-tag">${crit.icon} ${esc(crit.label)}</span>
          </div>
          <h3>${esc(card.num)} · ${esc(card.name)}</h3>
          ${card.baseName ? `<p style="font-size:11.5px;color:var(--ink-muted);margin:0 0 4px"><i>Família / Base padrão: ${esc(card.baseName)}</i></p>` : ''}
          <p style="font-size:12px;color:var(--accent);margin:0 0 6px;font-family:var(--font-mono)">Estado: ${esc(getRankText(card, st))}${st.cracked ? ' · ⚡ Trincada' : ''}</p>
          <p style="font-size:12.5px;color:var(--ink-muted);margin:0">${esc(card.flavor)}</p>
        </div>
      </div>

      ${sampleNote}

      <div class="tier-list">
        ${tiersHtml}
      </div>

      ${card.hysteresis ? `<div class="hysteresis-box"><strong>Histerese / Perda:</strong> ${esc(card.hysteresis)}</div>` : ''}

      <div class="sim-controls sim-only">
        <div style="font-family:var(--font-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-dim)">Simulador de Carreira (Salvo no Navegador)</div>
        ${simButtons}
        ${state.feedback ? `<p class="sim-feedback">${esc(state.feedback)}</p>` : ''}
      </div>

      ${card.statLink ? `<button data-screen-btn-inline="profile" style="width:100%">Ver Métrica no Perfil (${esc(f.name)}) →</button>` : ''}
    `;
  }

  function renderAltarScreen() {
    const el = document.getElementById('screen-altar');
    const fid = state.fighter;
    const f = FIGHTERS[fid];
    const fCards = state.fighters[fid].cards;

    let leftContent = '';

    if (state.altarSub === 'altar') {
      const slots = [];
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 4; x++) {
          const cid = Object.keys(fCards).find((id) => fCards[id].grid && fCards[id].grid[0] === x && fCards[id].grid[1] === y);
          if (!cid || !DECK[cid]) continue;
          const card = getCardForFighter(fid, cid);
          const st = fCards[cid];
          const vis = isAltarVisible(fid, cid);
          slots.push(renderTarotCard(card, st, { hidden: !vis, selected: state.selectedCard === cid }));
        }
      }
      leftContent = `
        <div class="panel">
          <div class="panel-head">
            <h3>Altar de ${esc(f.name)} (Grade 4×3 · Hades II)</h3>
            <span>${state.revealHidden ? 'Mostrando todas' : 'Adjacência ortogonal ativa'}</span>
          </div>
          <div class="altar-grid">${slots.join('')}</div>
        </div>
      `;
    } else if (state.altarSub === 'deck') {
      const fighterDeckIds = Object.keys(DECK).filter((cid) => {
        const c = DECK[cid];
        return c.category !== 'legendary' || f.legendaries.includes(cid);
      });
      const filters = [
        { k: 'all', label: `Todas (${fighterDeckIds.length})` },
        { k: 'positive', label: 'Positivas (12)' },
        { k: 'shadow', label: 'Sombrias (8)' },
        { k: 'feat', label: 'Feitos Épicos (4)' },
        { k: 'legendary', label: `Lendárias (${f.legendaries.length})` }
      ];
      const allIds = fighterDeckIds.filter((cid) => {
        if (state.deckFilter === 'all') return true;
        return DECK[cid].category === state.deckFilter;
      });
      const cardsHtml = allIds.map((cid) => {
        const card = getCardForFighter(fid, cid);
        const st = getCardState(fid, cid);
        return renderTarotCard(card, st, { selected: state.selectedCard === cid });
      }).join('');

      leftContent = `
        <div class="panel">
          <div class="panel-head">
            <h3>Baralho Completo v1.1 · Referência em ${esc(f.name)}</h3>
            <span>${allIds.length} cartas exibidas</span>
          </div>
          <div class="deck-filter-row">
            ${filters.map((flt) => `<button class="subtab ${state.deckFilter === flt.k ? 'active' : ''}" data-deck-filter="${flt.k}">${flt.label}</button>`).join('')}
          </div>
          <div class="deck-grid">${cardsHtml}</div>
        </div>
      `;
    } else {
      const featured = ['toq', 'ati', 'dis', 's_tanque', ...f.legendaries];
      const uniqueFeatured = [...new Set(featured)].filter((id) => DECK[id]);
      const galleryHtml = uniqueFeatured.map((cid) => {
        const card = getCardForFighter(fid, cid);
        const st = getCardState(fid, cid);
        const flipped = state.flipAllGallery || !!state.flippedMap[cid];
        return `
          <div style="display:flex;flex-direction:column;gap:8px;align-items:center">
            <div class="flip-scene" data-gallery-flip="${cid}" title="Clique para virar frente/verso">
              <div class="flip-card ${flipped ? 'is-flipped' : ''}">
                <div class="flip-face back-face">
                  <img src="${resolveImg(IMG_VERSO)}" alt="Verso da Arcana" />
                </div>
                <div class="flip-face front-face">
                  ${renderTarotCard(card, st, { selected: state.selectedCard === cid })}
                </div>
              </div>
            </div>
            <div style="font-size:11.5px;color:var(--ink-muted);text-align:center">${esc(card.num)} · ${esc(card.name)}</div>
          </div>
        `;
      }).join('');

      leftContent = `
        <div class="panel">
          <div class="panel-head">
            <h3>Verso Universal &amp; Galeria 3D (${esc(f.name)})</h3>
            <button id="btn-flip-all-gallery" class="btn-primary" style="padding:4px 10px;font-size:11.5px">
              ${state.flipAllGallery ? 'Mostrar Verso em Todas' : 'Revelar Todas em 3D'}
            </button>
          </div>
          <p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 14px">
            Clique em qualquer carta abaixo para testar a virada 3D do <strong>Verso Oficial das Arcanas</strong> para os arcanos ativos de ${esc(f.name)}.
          </p>
          <div class="flip-gallery-grid">
            <div style="display:flex;flex-direction:column;gap:8px;align-items:center">
              <div class="flip-scene" style="cursor:default">
                <div class="flip-card">
                  <div class="flip-face back-face">
                    <img src="${resolveImg(IMG_VERSO)}" alt="Verso Universal das Arcanas" />
                  </div>
                </div>
              </div>
              <div style="font-size:11.5px;color:var(--accent);text-align:center">Verso Universal Oficial</div>
            </div>
            ${galleryHtml}
          </div>
        </div>
      `;
    }

    const mobileOpen = state.mobileInspectorOpen ? 'mobile-open' : '';

    el.innerHTML = `
      <div class="altar-bar">
        <div class="subtabs">
          <button class="subtab ${state.altarSub === 'altar' ? 'active' : ''}" data-altar-sub="altar">Altar de ${esc(f.name)}</button>
          <button class="subtab ${state.altarSub === 'deck' ? 'active' : ''}" data-altar-sub="deck">Baralho Completo v1.1</button>
          <button class="subtab ${state.altarSub === 'flip' ? 'active' : ''}" data-altar-sub="flip">Verso &amp; Flip 3D</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${state.altarSub === 'altar' ? `<button id="btn-toggle-reveal" class="sim-only">${state.revealHidden ? 'Respeitar Adjacência' : 'Espiar Cartas Ocultas'}</button>` : ''}
          <button data-screen-btn-inline="profile">← Voltar ao Perfil (${esc(f.name)})</button>
        </div>
      </div>

      <div class="altar-layout">
        <div>${leftContent}</div>
        <aside class="inspector ${mobileOpen}" id="inspector-panel">
          ${renderInspector(fid)}
        </aside>
      </div>
    `;
  }

  function renderAll() {
    renderTopbar();
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    document.getElementById(`screen-${state.screen}`).classList.add('active');

    if (state.screen === 'select') renderSelectScreen();
    else if (state.screen === 'profile') renderProfileScreen();
    else renderAltarScreen();
  }

  /* ========================================================================
     MUTATIONS & EVENT DELEGATION
     ======================================================================== */
  function mutateCard(action) {
    const fid = state.fighter;
    const f = FIGHTERS[fid];
    const cid = state.selectedCard;
    const card = getCardForFighter(fid, cid);
    if (!card) return;
    const st = getCardState(fid, cid);
    state.feedback = '';

    if (card.category === 'shadow') {
      if (action === 'redeem' && st.degree > 0) {
        st.redemption = (st.redemption || 0) + 1;
        if (st.redemption >= card.redemptionReq) {
          st.degree = Math.max(0, st.degree - 1);
          st.redemption = 0;
          if (st.degree === 0) {
            st.purified = true;
            state.feedback = `✦ ${card.name} foi PURIFICADA em ${f.name}!`;
          } else {
            state.feedback = `✦ Brecha reduzida para Grau ${st.degree} em ${f.name}.`;
          }
        }
      } else if (action === 'aggravate') {
        st.purified = false;
        st.redemption = 0;
        st.degree = Math.min(3, st.degree + 1);
        state.feedback = `☠ ${card.name} agravada para ${getRankText(card, st)}.`;
      }
    } else if (card.category === 'positive') {
      if (action === 'plus') {
        if (st.degree >= 3) {
          state.feedback = 'Carta já está no Grau III (Épica — máximo).';
        } else {
          const target = card.tiers[st.degree];
          if (f.sample === 'inicial' && card.criterion === 'stat' && st.degree >= 1) {
            state.feedback = '🔒 Trava de Amostra ativa (<5 lutas ou 60 min): cartas estatísticas do PQD ficam no máx. em Grau I.';
          } else {
            st.progress += 1;
            if (st.progress >= target.req) {
              st.degree += 1;
              st.progress = st.degree >= 3 ? card.tiers[2].req : 0;
              st.cracked = false;
              state.feedback = `★ ${card.name} avançou para ${getRankText(card, st)}!`;
            }
          }
        }
      } else if (action === 'minus') {
        if (st.progress > 0 && st.degree < 3) {
          st.progress -= 1;
        } else if (st.degree > 0) {
          st.degree -= 1;
          st.progress = Math.max(0, card.tiers[st.degree].req - 1);
          st.cracked = false;
        }
      } else if (action === 'crack' && st.degree >= 1) {
        st.cracked = !st.cracked;
        state.feedback = st.cracked
          ? '⚡ Carta marcada como Trincada (Em Risco) para a próxima luta!'
          : '✓ Carta estabilizada (risco removido).';
      } else if (action === 'demote' && st.degree >= 1) {
        st.degree = Math.max(0, st.degree - 1);
        st.progress = 0;
        st.cracked = false;
        state.feedback = `↓ Carta rebaixada para ${getRankText(card, st)}.`;
      }
    } else {
      const rule = card.featRule;
      if (action === 'plus') {
        if (st.degree >= 1) {
          state.feedback = 'Carta já liberada no máximo.';
        } else {
          st.progress += 1;
          if (st.progress >= rule.req) {
            st.degree = 1;
            st.progress = rule.req;
            st.cracked = false;
            state.feedback = `★ ${card.name} liberada para ${f.name}!`;
          }
        }
      } else if (action === 'minus') {
        if (st.degree >= 1) {
          st.degree = 0;
          st.progress = Math.max(0, rule.req - 1);
          st.cracked = false;
        } else if (st.progress > 0) {
          st.progress -= 1;
        }
      } else if (action === 'crack' && st.degree >= 1) {
        st.cracked = !st.cracked;
      } else if (action === 'demote' && st.degree >= 1) {
        st.degree = 0;
        st.progress = 0;
        st.cracked = false;
      }
    }

    saveState();
    renderAll();
  }

  document.addEventListener('click', (e) => {
    const t = e.target;

    const screenBtn = t.closest('[data-screen-btn], [data-screen-btn-inline]');
    if (screenBtn) {
      const next = screenBtn.getAttribute('data-screen-btn') || screenBtn.getAttribute('data-screen-btn-inline');
      state.screen = next;
      state.feedback = '';
      state.mobileInspectorOpen = false;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const pickFighter = t.closest('[data-pick-fighter]');
    if (pickFighter) {
      const nextFid = pickFighter.getAttribute('data-pick-fighter');
      state.fighter = nextFid;
      const c = DECK[state.selectedCard];
      if (!c || (c.category === 'legendary' && !FIGHTERS[nextFid].legendaries.includes(state.selectedCard))) {
        state.selectedCard = nextFid === 'pqd' ? 'toq' : 'toq';
      }
      state.feedback = '';
      state.inspectorFlipped = false;
      state.flippedMap = {};
      state.flipAllGallery = false;
      saveState();
      renderAll();
      return;
    }

    const enterFighter = t.closest('[data-enter-fighter]');
    if (enterFighter) {
      const nextFid = enterFighter.getAttribute('data-enter-fighter');
      state.fighter = nextFid;
      const c = DECK[state.selectedCard];
      if (!c || (c.category === 'legendary' && !FIGHTERS[nextFid].legendaries.includes(state.selectedCard))) {
        state.selectedCard = 'toq';
      }
      state.screen = enterFighter.getAttribute('data-target-screen') || 'profile';
      state.feedback = '';
      state.inspectorFlipped = false;
      state.mobileInspectorOpen = false;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const jumpCard = t.closest('[data-jump-card]');
    if (jumpCard) {
      state.selectedCard = jumpCard.getAttribute('data-jump-card');
      state.screen = 'altar';
      const inAltar = !!state.fighters[state.fighter].cards[state.selectedCard]?.grid;
      state.altarSub = inAltar ? 'altar' : 'deck';
      state.feedback = '';
      state.inspectorFlipped = false;
      state.mobileInspectorOpen = true;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (t.closest('#btn-recording')) {
      state.recording = !state.recording;
      saveState();
      renderTopbar();
      return;
    }

    if (t.closest('#btn-reset')) {
      state = defaultState();
      saveState();
      renderAll();
      return;
    }

    if (t.closest('#showcase-flip-trigger') || t.closest('#btn-flip-showcase')) {
      state.showcaseFlipped = !state.showcaseFlipped;
      renderSelectScreen();
      return;
    }

    const altarSubBtn = t.closest('[data-altar-sub]');
    if (altarSubBtn) {
      state.altarSub = altarSubBtn.getAttribute('data-altar-sub');
      state.feedback = '';
      saveState();
      renderAltarScreen();
      return;
    }

    const deckFilterBtn = t.closest('[data-deck-filter]');
    if (deckFilterBtn) {
      state.deckFilter = deckFilterBtn.getAttribute('data-deck-filter');
      saveState();
      renderAltarScreen();
      return;
    }

    if (t.closest('#btn-toggle-reveal')) {
      state.revealHidden = !state.revealHidden;
      renderAltarScreen();
      return;
    }

    if (t.closest('#btn-flip-inspector') || t.closest('#inspector-flip-trigger')) {
      state.inspectorFlipped = !state.inspectorFlipped;
      renderAltarScreen();
      return;
    }

    if (t.closest('#btn-flip-all-gallery')) {
      state.flipAllGallery = !state.flipAllGallery;
      state.flippedMap = {};
      renderAltarScreen();
      return;
    }

    const galleryFlip = t.closest('[data-gallery-flip]');
    if (galleryFlip) {
      const cid = galleryFlip.getAttribute('data-gallery-flip');
      state.flippedMap[cid] = !state.flippedMap[cid];
      state.selectedCard = cid;
      state.mobileInspectorOpen = false;
      renderAltarScreen();
      return;
    }

    if (t.closest('#btn-close-inspector')) {
      state.mobileInspectorOpen = false;
      renderAltarScreen();
      return;
    }

    const simBtn = t.closest('[data-sim]');
    if (simBtn) {
      mutateCard(simBtn.getAttribute('data-sim'));
      return;
    }

    const cardNode = t.closest('.tarot-card[data-card-id]');
    if (cardNode && state.screen === 'altar') {
      state.selectedCard = cardNode.getAttribute('data-card-id');
      state.feedback = '';
      state.inspectorFlipped = false;
      state.mobileInspectorOpen = true;
      saveState();
      renderAltarScreen();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'presenter-note-input') {
      state.fighters[state.fighter].presenterNote = e.target.value;
      saveState();
      const ro = document.querySelector('.presenter-readonly');
      if (ro) ro.textContent = '“' + e.target.value + '”';
    }
  });

  renderAll();
})();
