/* ==========================================================================
   Carta na Luva v1.0 — Baralho Completo, Regras, Lutadores e SVG Emblems
   ========================================================================== */

const IMG_VERSO = 'img/verso_arcana.jpg';

const CRITERION_META = {
  stat: { icon: '📊', label: 'Estatística', desc: 'Régua por percentil da divisão (UFCStats / Tapology / BestFightOdds).' },
  read: { icon: '👁️', label: 'Leitura de luta', desc: 'Veredito do apresentador + debate nos comentários.' },
  hybrid: { icon: '⚖️', label: 'Híbrida', desc: 'Mínimo estatístico combinado com validação qualitativa no cage.' }
};

const S = 'stroke="#1e160d" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"';
const S_SH = 'stroke="#8a2c25" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"';

const ICONS = {
  bolt: `<svg viewBox="0 0 100 100"><path d="M58 6 22 56h24l-8 38 40-54H54z" fill="#cfa444" ${S}/></svg>`,
  aim: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#ebe0c3" ${S}/><circle cx="50" cy="50" r="16" fill="#8a2c25" ${S}/><path d="M50 6v22M50 72v22M6 50h22M72 50h22" fill="none" ${S}/></svg>`,
  wave: `<svg viewBox="0 0 100 100"><path d="M8 36q21-24 42 0t42 0M8 66q21-24 42 0t42 0" fill="none" stroke="#1e160d" stroke-width="9" stroke-linecap="round"/><path d="M8 36q21-24 42 0t42 0M8 66q21-24 42 0t42 0" fill="none" stroke="#cfa444" stroke-width="4.5" stroke-linecap="round"/></svg>`,
  anvil: `<svg viewBox="0 0 100 100"><path d="M18 30h64l-8 20H26z" fill="#70624f" ${S}/><path d="M36 50v24H22l-4 12h64l-4-12H64V50z" fill="#cfa444" ${S}/><path d="M50 8v18M42 18l8 8 8-8" fill="none" ${S}/></svg>`,
  serpent: `<svg viewBox="0 0 100 100"><path d="M26 84c-8-14 6-26 24-28s30-14 22-28c-6-10-24-12-34-2" fill="none" stroke="#1e160d" stroke-width="11" stroke-linecap="round"/><path d="M26 84c-8-14 6-26 24-28s30-14 22-28c-6-10-24-12-34-2" fill="none" stroke="#6b7d3b" stroke-width="5.5" stroke-linecap="round"/><circle cx="35" cy="24" r="7" fill="#cfa444" ${S}/></svg>`,
  wall: `<svg viewBox="0 0 100 100"><rect x="14" y="20" width="72" height="62" rx="4" fill="#9c8a6d" ${S}/><path d="M14 40h72M14 60h72M38 20v20M62 20v20M50 40v20M38 60v22M62 60v22" fill="none" ${S}/></svg>`,
  lungs: `<svg viewBox="0 0 100 100"><path d="M50 14v32M44 42c-16 0-28 12-28 30 0 12 10 16 20 14 6-1 8-7 8-16zM56 42c16 0 28 12 28 30 0 12-10 16-20 14-6-1-8-7-8-16z" fill="#cfa444" ${S}/></svg>`,
  stone: `<svg viewBox="0 0 100 100"><polygon points="50,10 82,30 76,78 50,90 24,78 18,30" fill="#8b8378" ${S}/><path d="M50 10v80M18 30l32 16 32-16" fill="none" ${S}/></svg>`,
  ghost: `<svg viewBox="0 0 100 100"><path d="M50 12c-18 0-30 14-30 34v38l10-8 10 8 10-8 10 8 10-8 10 8V46c0-20-12-34-30-34z" fill="#e8ddc5" ${S}/><circle cx="40" cy="44" r="5" fill="#1e160d"/><circle cx="60" cy="44" r="5" fill="#1e160d"/></svg>`,
  chev: `<svg viewBox="0 0 100 100"><path d="M14 38 50 14l36 24v15L50 29 14 53z" fill="#6b7d3b" ${S}/><path d="M14 63 50 39l36 24v15L50 54 14 78z" fill="#cfa444" ${S}/></svg>`,
  chess: `<svg viewBox="0 0 100 100"><path d="M26 88V62h48v26zM30 62l5-30h30l5 30" fill="#6b7d3b" ${S}/><path d="M26 32V14h10v8h8v-8h12v8h8v-8h10v18z" fill="#cfa444" ${S}/></svg>`,
  eye: `<svg viewBox="0 0 100 100"><path d="M8 50q42-40 84 0-42 40-84 0z" fill="#ebe0c3" ${S}/><circle cx="50" cy="50" r="16" fill="#6b7d3b" ${S}/><circle cx="50" cy="50" r="6" fill="#1e160d"/></svg>`,
  /* Shadow icons */
  sh_target: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="none" ${S_SH}/><circle cx="50" cy="50" r="18" fill="none" ${S_SH}/><path d="M24 24l52 52M76 24L24 76" fill="none" stroke="#c9463b" stroke-width="5" stroke-linecap="round"/></svg>`,
  sh_empty: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="#8a2c25" stroke-width="4" stroke-dasharray="7 6"/><path d="M26 74L74 26" stroke="#c9463b" stroke-width="5" stroke-linecap="round"/></svg>`,
  sh_trap: `<svg viewBox="0 0 100 100"><path d="M14 72h72M24 72l12-28 14 14 14-14 12 28" fill="none" stroke="#c9463b" stroke-width="4.5" stroke-linejoin="round"/><path d="M50 14v28M40 30l10 12 10-12" fill="none" ${S_SH}/></svg>`,
  sh_neck: `<svg viewBox="0 0 100 100"><circle cx="50" cy="48" r="24" fill="none" stroke="#c9463b" stroke-width="6"/><path d="M50 72v18M42 82h16" stroke="#8a2c25" stroke-width="5" stroke-linecap="round"/></svg>`,
  sh_glass: `<svg viewBox="0 0 100 100"><path d="M26 16h48L58 50l16 34H26l16-34z" fill="none" ${S_SH}/><path d="M40 32l24 38" stroke="#c9463b" stroke-width="4" stroke-linecap="round"/></svg>`,
  sh_shatter: `<svg viewBox="0 0 100 100"><polygon points="50,12 80,32 70,76 50,88 26,74 20,30" fill="none" ${S_SH}/><path d="M50 12L42 46l18 8-12 34" fill="none" stroke="#c9463b" stroke-width="4.5" stroke-linejoin="round"/></svg>`,
  sh_rage: `<svg viewBox="0 0 100 100"><path d="M20 76c4-22 14-36 30-56 12 16 26 30 30 56-16-8-44-8-60 0z" fill="#8a2c25" stroke="#c9463b" stroke-width="3.5"/></svg>`,
  sh_stage: `<svg viewBox="0 0 100 100"><polygon points="50,12 18,86 82,86" fill="none" ${S_SH}/><circle cx="50" cy="56" r="10" fill="#c9463b"/></svg>`,
  /* Feat & Legendary icons */
  blitz: `<svg viewBox="0 0 100 100"><path d="M36 10 14 54h20l-8 36 34-46H40zM74 14 52 54h18l-8 32 28-40H72z" fill="#dfb859" ${S}/></svg>`,
  cruel: `<svg viewBox="0 0 100 100"><path d="M50 8l9 25 26-7-13 23 20 19-27 2-5 24-10-22-10 22-5-24-27-2 20-19-13-23 26 7z" fill="#a82c24" ${S}/><circle cx="50" cy="50" r="9" fill="#f5e6bf"/></svg>`,
  giant: `<svg viewBox="0 0 100 100"><path d="M26 78L76 28M64 20l16 16-20 4z" fill="#cfa444" ${S}/><circle cx="32" cy="72" r="14" fill="none" ${S}/></svg>`,
  war: `<svg viewBox="0 0 100 100"><path d="M22 78L78 22M22 22l56 56" stroke="#1e160d" stroke-width="10" stroke-linecap="round"/><path d="M22 78L78 22M22 22l56 56" stroke="#dfb859" stroke-width="5" stroke-linecap="round"/></svg>`,
  shield: `<svg viewBox="0 0 100 100"><path d="M50 10 16 24v26c0 22 15 34 34 42 19-8 34-20 34-42V24z" fill="#ebe0c3" ${S}/><path d="M50 30l6 14h15l-12 9 4 15-13-8-13 8 4-15-12-9h15z" fill="#cfa444" ${S}/></svg>`,
  smoke: `<svg viewBox="0 0 100 100"><path d="M38 90c-12-14 10-22 0-36s14-22 4-38M60 90c-12-14 10-22 0-36s14-22 4-38" fill="none" stroke="#1e160d" stroke-width="10" stroke-linecap="round"/><path d="M38 90c-12-14 10-22 0-36s14-22 4-38M60 90c-12-14 10-22 0-36s14-22 4-38" fill="none" stroke="#e8ddd5" stroke-width="4.5" stroke-linecap="round"/></svg>`,
  nightmare: `<svg viewBox="0 0 100 100"><path d="M50 12c-20 0-32 14-32 34 0 14 8 22 14 26v12h36V72c6-4 14-12 14-26 0-20-12-34-32-34z" fill="#8a2c25" ${S}/><circle cx="38" cy="46" r="6" fill="#ebe0c3"/><circle cx="62" cy="46" r="6" fill="#ebe0c3"/></svg>`,
  bow: `<svg viewBox="0 0 100 100"><path d="M34 12c28 16 28 60 0 76" fill="none" stroke="#1e160d" stroke-width="8" stroke-linecap="round"/><path d="M34 12c28 16 28 60 0 76" fill="none" stroke="#cfa444" stroke-width="4" stroke-linecap="round"/><path d="M34 12v76M14 50h70M74 42l12 8-12 8" fill="none" ${S}/></svg>`,
  flame: `<svg viewBox="0 0 100 100"><path d="M52 10c14 18 24 30 24 48a24 24 0 1 1-48 0c0-14 10-24 16-32 2 8 6 12 8 12 0-12 0-20 0-28z" fill="#df903b" ${S}/></svg>`,
  rematch: `<svg viewBox="0 0 100 100"><path d="M80 40A32 32 0 0 0 24 34" fill="none" stroke="#1e160d" stroke-width="7" stroke-linecap="round"/><path d="M14 18l10 18 18-8z" fill="#c9542f" ${S}/><path d="M20 60a32 32 0 0 0 56 6" fill="none" stroke="#1e160d" stroke-width="7" stroke-linecap="round"/><path d="M86 82 76 64l-18 8z" fill="#c9542f" ${S}/></svg>`
};

const DECK = {
  /* ==================== 12 ARCANAS POSITIVAS PADRÃO ==================== */
  toq: {
    id: 'toq', num: 'I', name: 'O Toque da Morte', category: 'positive', pillar: 'Trocação',
    criterion: 'stat', statLink: 'kd15', img: 'img/arcana_toque.jpg', svg: 'bolt',
    flavor: 'Poder de derrubada inerente ao golpe (figurado, sem medição direta de força).',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: '1 knockdown limpo marcante ou entrar no Top 30% da divisão em KD/15 min.' },
      { label: 'Grau II · Rara', req: 2, rule: 'Top 15% em KD/15 min (com amostra mín. de 5 lutas ou 60 min) em 2 lutas seguidas.' },
      { label: 'Grau III · Épica', req: 3, rule: 'Top 10% (ou 5%) da divisão em KD/15 min mantido por 3 lutas seguidas.' }
    ],
    hysteresis: 'Trinca se cair abaixo do Top 20% ou passar 2 lutas seguidas sem knockdown nem ameaça real de queda.'
  },
  ati: {
    id: 'ati', num: 'II', name: 'O Atirador', category: 'positive', pillar: 'Trocação',
    criterion: 'stat', statLink: 'acc', img: '', svg: 'aim',
    flavor: 'Precisão cirúrgica acima de volume vazio: acertar o que muda a luta.',
    tiers: [
      { label: 'Grau I · Comum', req: 2, rule: 'Precisão em golpes significativos no Top 30% da divisão (≥2 lutas).' },
      { label: 'Grau II · Rara', req: 2, rule: 'Top 15% de precisão com amostra mínima em luta em pé.' },
      { label: 'Grau III · Épica', req: 3, rule: 'Top 5–10% de precisão sustentado em 3 lutas seguidas.' }
    ],
    hysteresis: 'Trinca se cair abaixo do Top 25% da divisão por 2 lutas seguidas em pé.'
  },
  flu: {
    id: 'flu', num: 'III', name: 'A Fluidez', category: 'positive', pillar: 'Trocação',
    criterion: 'hybrid', statLink: 'pace', img: '', svg: 'wave',
    flavor: 'Encadear combinações, fintas e ângulos sem quebrar o próprio ritmo.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: '1 luta conectando combinações limpas com saldo positivo de golpes.' },
      { label: 'Grau II · Rara', req: 3, rule: 'Repetir em 3 lutas mantendo volume e precisão acima da mediana.' },
      { label: 'Grau III · Épica', req: 2, rule: 'Ditar o ritmo em pé contra 2+ adversários ranqueados.' }
    ],
    hysteresis: 'Trinca se travar o volume ou perder claramente o ritmo em pé em 2 lutas seguidas.'
  },
  gra: {
    id: 'gra', num: 'IV', name: 'A Gravidade', category: 'positive', pillar: 'Agarrada & Chão',
    criterion: 'stat', statLink: 'td', img: '', svg: 'anvil',
    flavor: 'Transformar a luta em peso absoluto no clinch, na queda e no controle por cima.',
    tiers: [
      { label: 'Grau I · Comum', req: 2, rule: 'Quedas/15 min ou tempo de controle no Top 30% (≥2 lutas).' },
      { label: 'Grau II · Rara', req: 2, rule: 'Top 15% com amostra mínima e alta conversão de tentativas.' },
      { label: 'Grau III · Épica', req: 3, rule: 'Top 10% dominando grapplers ou ranqueados por 3 lutas.' }
    ],
    hysteresis: 'Trinca se passar 2 lutas sem controle efetivo nem quedas quando buscar o chão.'
  },
  ser: {
    id: 'ser', num: 'V', name: 'A Serpente', category: 'positive', pillar: 'Agarrada & Chão',
    criterion: 'stat', statLink: 'td', img: '', svg: 'serpent',
    flavor: 'Qualquer descuido vira pescoço, braço ou transição letal no solo.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: '1 finalização no UFC ou sub/15 min no Top 30%.' },
      { label: 'Grau II · Rara', req: 2, rule: '≥2 finalizações no UFC (ou Top 15% sub/15 min).' },
      { label: 'Grau III · Épica', req: 3, rule: '≥3 finalizações (incluindo ranqueado) ou ameaça constante de bote.' }
    ],
    hysteresis: 'Trinca se perder posições de ataque recorrentemente sem oferecer perigo no chão.'
  },
  mur: {
    id: 'mur', num: 'VI', name: 'A Muralha', category: 'positive', pillar: 'Agarrada & Chão',
    criterion: 'stat', statLink: 'tdd', img: '', svg: 'wall',
    flavor: 'Negar quedas, levantar rápido da grade e manter o duelo onde quer lutar.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: 'Defesa de quedas ≥75% (mínimo de 3 tentativas defendidas).' },
      { label: 'Grau II · Rara', req: 2, rule: 'TDD Top 15% (≥10 tentativas) ou neutralizar 1 especialista.' },
      { label: 'Grau III · Épica', req: 3, rule: 'TDD Top 10% frustrando múltiplos wrestlers ranqueados.' }
    ],
    hysteresis: 'Trinca se sofrer quedas múltiplas e ficar preso por baixo na luta seguinte.'
  },
  tan: {
    id: 'tan', num: 'VII', name: 'O Tanque', category: 'positive', pillar: 'Físico & Gás',
    criterion: 'hybrid', statLink: 'pace', img: '', svg: 'lungs',
    flavor: 'O relógio corre a favor: manter ou acelerar a pressão enquanto o rival desaba.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: 'Manter ou subir o ritmo no R3 em 1 luta exigente.' },
      { label: 'Grau II · Rara', req: 3, rule: 'Repetir consistência de gás em 3 lutas (ou entregar 1 guerra de 5 rounds).' },
      { label: 'Grau III · Épica', req: 2, rule: 'Dominar rounds de campeonato (R4/R5) contra a elite.' }
    ],
    hysteresis: 'Trinca se cair drasticamente de produção a partir do 2º/3º round.'
  },
  grn: {
    id: 'grn', num: 'VIII', name: 'O Granito', category: 'positive', pillar: 'Físico & Gás',
    criterion: 'hybrid', statLink: 'str_def', img: '', svg: 'stone',
    flavor: 'Absorver impacto pesado sem desmoronar a postura ou o plano de luta.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: 'Absorver golpe pesado ou KD em combate e seguir competitivo.' },
      { label: 'Grau II · Rara', req: 2, rule: 'Zero derrotas por KO/TKO com amostra mínima consolidada.' },
      { label: 'Grau III · Épica', req: 3, rule: 'Provar queixo contra múltiplos nocauteadores da elite.' }
    ],
    hysteresis: 'Trinca imediatamente após sofrer knockdown limpo severo ou derrota por KO/TKO.'
  },
  fan: {
    id: 'fan', num: 'IX', name: 'O Fantasma', category: 'positive', pillar: 'Físico & Gás',
    criterion: 'stat', statLink: 'str_def', img: '', svg: 'ghost',
    flavor: 'Estar fora da linha de fogo: controle de distância, pêndulo e baixa absorção.',
    tiers: [
      { label: 'Grau I · Comum', req: 2, rule: 'Defesa de golpes no Top 30% da divisão / baixa taxa absorvida.' },
      { label: 'Grau II · Rara', req: 2, rule: 'Top 15% em defesa de golpes com amostra mínima.' },
      { label: 'Grau III · Épica', req: 3, rule: 'Top 10% sustentado contra trocadores ranqueados.' }
    ],
    hysteresis: 'Trinca se passar 2 lutas absorvendo golpes limpos acima da média da divisão.'
  },
  dis: {
    id: 'dis', num: 'X', name: 'A Disciplina', category: 'positive', pillar: 'Mente & Tática',
    criterion: 'read', statLink: '', img: '', svg: 'chev',
    flavor: 'Base do tabuleiro: rotina, corte de peso limpo, preparo e execução fiel do plano.',
    tiers: [
      { label: 'Grau I · Comum', req: 2, rule: 'Cumprir o plano de jogo em 2 lutas + zero falhas na balança.' },
      { label: 'Grau II · Rara', req: 4, rule: 'Consistência tática e profissionalismo em 4+ lutas seguidas.' },
      { label: 'Grau III · Épica', req: 2, rule: 'Execução impecável contra estilos extremos ou em main events.' }
    ],
    hysteresis: 'Trinca se falhar na balança ou abandonar a disciplina tática por impulso.'
  },
  est: {
    id: 'est', num: 'XI', name: 'O Estrategista', category: 'positive', pillar: 'Mente & Tática',
    criterion: 'read', statLink: '', img: '', svg: 'chess',
    flavor: 'Leitura fria de combate: ajustar o plano entre rounds como num mapa de operação.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: '1 vitória construída com ajuste tático nítido entre rounds.' },
      { label: 'Grau II · Rara', req: 3, rule: '2–3 lutas resolvidas por leitura e adaptação dentro do cage.' },
      { label: 'Grau III · Épica', req: 2, rule: 'Desarmar gameplans completos da elite em tempo real.' }
    ],
    hysteresis: 'Trinca se insistir num plano que não funciona sem ajustar por 2 lutas seguidas.'
  },
  luc: {
    id: 'luc', num: 'XII', name: 'A Lucidez', category: 'positive', pillar: 'Mente & Tática',
    criterion: 'read', statLink: '', img: '', svg: 'eye',
    flavor: 'Decidir bem sob pressão extrema, mesmo cansado, sangrando ou machucado.',
    tiers: [
      { label: 'Grau I · Comum', req: 1, rule: 'Boas decisões defensivas/táticas em momento de aperto numa luta.' },
      { label: 'Grau II · Rara', req: 3, rule: 'Frieza comprovada em 3 situações críticas de combate.' },
      { label: 'Grau III · Épica', req: 2, rule: 'Calma cirúrgica após knockdown ou perigo real contra a elite.' }
    ],
    hysteresis: 'Trinca se tomar decisões precipitadas ou entrar em pânico quando atingido.'
  },

  /* ==================== 8 ARCANAS SOMBRIAS / NEGATIVAS ==================== */
  s_alvo: {
    id: 's_alvo', num: 'S1', name: 'O Alvo Fixo', category: 'shadow', pillar: 'Sombra · Defesa',
    criterion: 'stat', statLink: 'str_def', img: '', svg: 'sh_target',
    flavor: 'Cabeça estática no eixo ou guarda permeável: absorve limpo demais quando pressionado.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Defesa de golpes abaixo do Top 70% (ou Bottom 25%) com golpes limpos sofridos.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Defesa no Bottom 15% da divisão em lutas consecutivas com dano visível.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Padrão crônico de exposição defensiva explorado por múltiplos rivais.' }
    ],
    redemptionReq: 2,
    redemptionRule: '2 lutas seguidas com defesa de golpes acima da mediana da divisão reduzem 1 grau até purificar.'
  },
  s_vol: {
    id: 's_vol', num: 'S2', name: 'O Volume Vazio', category: 'shadow', pillar: 'Sombra · Trocação',
    criterion: 'stat', statLink: 'kd15', img: '', svg: 'sh_empty',
    flavor: 'Muito tempo de cage sem gerar knockdowns nem ameaça real de encerrar a luta.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'KD/15 min e taxa de via rápida no piso da divisão (Bottom 20%).' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Sequência longa sem ferir o oponente nem forçar recuo.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Dependência crônica de decisões apertadas sem poder de definição.' }
    ],
    redemptionReq: 2,
    redemptionRule: 'Produzir knockdown limpo ou vitória pela via rápida em 2 combates purifica a brecha.'
  },
  s_presa: {
    id: 's_presa', num: 'S3', name: 'A Presa no Chão', category: 'shadow', pillar: 'Sombra · Agarrada',
    criterion: 'stat', statLink: 'tdd', img: '', svg: 'sh_trap',
    flavor: 'Dificuldade recorrente em parar quedas ou escapar quando estabilizado por baixo.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Quedado e controlado por longo período / TDD no Bottom 25%.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Derrotas ou rounds perdidos repetidamente por controle no solo.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Vulnerabilidade notória que vira o roteiro padrão de todo adversário.' }
    ],
    redemptionReq: 2,
    redemptionRule: 'Neutralizar especialista em quedas ou entregar TDD ≥75% em 2 lutas seguidas.'
  },
  s_pesc: {
    id: 's_pesc', num: 'S4', name: 'O Pescoço Exposto', category: 'shadow', pillar: 'Sombra · Chão',
    criterion: 'stat', statLink: 'tdd', img: '', svg: 'sh_neck',
    flavor: 'Ceder as costas ou abrir brechas de finalização na hora de levantar ou atacar.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Derrota por finalização recente ou múltiplos ataques encaixados sofridos.' },
      { label: 'Grau II · Brecha', req: 2, rule: '2+ derrotas por finalização cedendo posições semelhantes.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Padrão recorrente de entrega de pescoço/braço sob pressão no solo.' }
    ],
    redemptionReq: 2,
    redemptionRule: 'Sobreviver e vencer grapplers sem ceder posições críticas por 2 lutas.'
  },
  s_tanque: {
    id: 's_tanque', num: 'S5', name: 'O Tanque Vazio', category: 'shadow', pillar: 'Sombra · Físico',
    criterion: 'hybrid', statLink: 'pace', img: 'img/arcana_tanque_vazio.jpg', svg: 'sh_glass',
    flavor: 'Queda abrupta de explosão, postura e defesa a partir do 2º ou 3º round.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Queda nítida de volume e guarda baixa na segunda metade de 1 luta.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Fadiga decisiva em 2 lutas seguidas mudando o rumo do combate.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Desabamento físico crônico sempre que o combate passa do R1.' }
    ],
    redemptionReq: 2,
    redemptionRule: 'Completar 2 lutas exigentes mantendo ritmo e guarda até o gongo final.'
  },
  s_vidro: {
    id: 's_vidro', num: 'S6', name: 'O Vidro', category: 'shadow', pillar: 'Sombra · Queixo',
    criterion: 'stat', statLink: 'str_def', img: '', svg: 'sh_shatter',
    flavor: 'Sinais de desgaste na absorção de impacto: dobra com golpes que antes sustentava.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Múltiplos knockdowns sofridos ou nocaute limpo recente.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Sequência de derrotas por KO/TKO em janela curta.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Fragilidade recorrente diante de impacto limpo.' }
    ],
    redemptionReq: 2,
    redemptionRule: '2 lutas absorvendo golpes limpos de trocadores sem dobrar.'
  },
  s_ira: {
    id: 's_ira', num: 'S7', name: 'A Ira Cega', category: 'shadow', pillar: 'Sombra · Mente',
    criterion: 'read', statLink: '', img: '', svg: 'sh_rage',
    flavor: 'Abandonar a estratégia, aceitar provocação ou entrar em trocação aberta emocional.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Fugiu do plano ao ser provocado ou acertado e pagou o preço.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Reincidência em entrar na luta do adversário por orgulho.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Autossabotagem tática constante sempre que o combate esquenta.' }
    ],
    redemptionReq: 2,
    redemptionRule: '2 lutas executando plano tático frio do primeiro ao último segundo.'
  },
  s_palco: {
    id: 's_palco', num: 'S8', name: 'A Sombra do Palco', category: 'shadow', pillar: 'Sombra · Palco',
    criterion: 'hybrid', statLink: '', img: '', svg: 'sh_stage',
    flavor: 'O desempenho encolhe nos maiores holofotes: main events, cinturão ou favoritismo.',
    tiers: [
      { label: 'Grau I · Alerta', req: 1, rule: 'Atuação muito abaixo do padrão em luta de grande visibilidade.' },
      { label: 'Grau II · Brecha', req: 2, rule: 'Travamento recorrente em lutas principais ou valendo título.' },
      { label: 'Grau III · Maldição', req: 3, rule: 'Histórico consistente de queda sob holofote máximo.' }
    ],
    redemptionReq: 2,
    redemptionRule: 'Vencer combates de alto holofote entregando o próprio jogo sem travar.'
  },

  /* ==================== 4 ARCANAS DE FEITO (NASCEM ÉPICAS) ==================== */
  e_blitz: {
    id: 'e_blitz', num: 'E1', name: 'A Blitz', category: 'feat', pillar: 'Feito Épico',
    criterion: 'stat', statLink: 'fin', img: '', svg: 'blitz',
    flavor: 'Não deixa a luta envelhecer: sequência de vitórias pela via rápida no arranque.',
    featRule: { label: 'Épica de Feito', req: 3, rule: '3 vitórias seguidas pela via rápida (especialmente no R1 ou R2).', prereq: 'Sugestão de pré-requisito: Grau II em Trocação ou Chão.' },
    hysteresis: 'Trinca se passar 2 lutas seguidas vencendo apenas por pontos sem ameaça de interrupção.'
  },
  e_cruel: {
    id: 'e_cruel', num: 'E2', name: 'A Crueldade', category: 'feat', pillar: 'Feito Épico',
    criterion: 'hybrid', statLink: 'fin', img: '', svg: 'cruel',
    flavor: 'Cheira o sangue e encerra no ato: conversão implacável quando o rival balança.',
    featRule: { label: 'Épica de Feito', req: 3, rule: 'Alta taxa de conversão de knockdown/perigo em finalização ou TKO imediato.', prereq: 'Sugestão de pré-requisito: O Toque da Morte ou A Serpente.' },
    hysteresis: 'Trinca se deixar adversários claramente feridos escaparem em 2 lutas seguidas.'
  },
  e_gigante: {
    id: 'e_gigante', num: 'E3', name: 'O Caçador de Gigantes', category: 'feat', pillar: 'Feito Épico',
    criterion: 'stat', statLink: '', img: '', svg: 'giant',
    flavor: 'Derruba o consenso das bolsas: vence quando entra como zebra declarada.',
    featRule: { label: 'Épica de Feito', req: 2, rule: '≥2 vitórias como azarão claro definido antes da luta no BestFightOdds.', prereq: 'Sem pré-requisito; nasce da ousadia contra o ranking/odds.' },
    hysteresis: 'Não rebaixa com derrotas como favorito, mas perde brilho se cair diante de rivais abaixo do ranking.'
  },
  e_guerra: {
    id: 'e_guerra', num: 'E4', name: 'O Senhor das Guerras', category: 'feat', pillar: 'Feito Épico',
    criterion: 'hybrid', statLink: 'pace', img: '', svg: 'war',
    flavor: 'Cresce no caos de 25 minutos: sobrevive à tempestade e devolve em dobro.',
    featRule: { label: 'Épica de Feito', req: 2, rule: 'Múltiplas vitórias em guerras de 5 rounds ou viradas de resistência extrema.', prereq: 'Sugestão de pré-requisito: O Tanque ou O Granito.' },
    hysteresis: 'Trinca se ceder fisicamente em combates prolongados.'
  },

  /* ==================== ARCANAS LENDÁRIAS EXCLUSIVAS ==================== */
  pqd_men: {
    id: 'pqd_men', num: 'XXI', name: 'A Mente Inquebrável', category: 'legendary', pillar: 'Lendária · PQD',
    criterion: 'read', statLink: '', img: 'img/arcana_mente.jpg', svg: 'shield',
    flavor: 'Espírito de tropa sob fogo pesado: virar na adversidade extrema ou vencer como azarão.',
    featRule: { label: 'Lendária Exclusiva', req: 1, rule: 'Virar a luta estando em apuros severos OU vencer como azarão definido antes da luta (odds/ranking).', prereq: 'Carta assinatura do PQD (espaço aberto para novas lendárias).' },
    hysteresis: 'Lendária de carreira: pode trincar apenas se demonstrar quebra emocional clara sob pressão.'
  },
  prates_nic: {
    id: 'prates_nic', num: 'XXI', name: 'A Nicotina', category: 'legendary', pillar: 'Lendária · Ícone (Prates)',
    criterion: 'read', statLink: 'fin', img: 'img/arcana_nicotina.jpg', svg: 'smoke',
    flavor: 'Carta de ícone / personalidade rock’n’roll do Nightmare: entregar explosão e ritmo apesar do estilo fora do cage.',
    featRule: { label: 'Lendária / Carta de Ícone', req: 1, rule: 'Liberada por momento marcante reconhecível pelo público, sem régua estatística obrigatória (a lendária de habilidade de Prates segue em aberto).', prereq: 'Conceito de Carta de Ícone da v0.4 integrado à v1.1.' },
    hysteresis: 'Trinca na hora se perder claramente pelo gás (conecta direto com O Tanque Vazio).'
  },
  prates_pes: {
    id: 'prates_pes', num: 'XXII', name: 'O Pesadelo', category: 'legendary', pillar: 'Lendária · Prates',
    criterion: 'hybrid', statLink: 'kd15', img: '', svg: 'nightmare',
    flavor: 'Segunda lendária possível: transformar o combate em caçada psicológica até o apagão.',
    featRule: { label: 'Lendária Exclusiva', req: 3, rule: 'Emendar sequência dominante de nocautes em pé contra rivais ranqueados no meio-médio.', prereq: 'Exemplo de como cada atleta pode ter mais de 1 Lendária.' },
    hysteresis: 'Trinca se for completamente anulado no grappling ou perder o fator intimidação.'
  },
  poatan_rev: {
    id: 'poatan_rev', num: 'XXI', name: 'A Revanche', category: 'legendary', pillar: 'Lendária · Poatan',
    criterion: 'read', statLink: '', img: '', svg: 'rematch',
    flavor: 'Voltar e acertar as contas: vencer uma luta que é revanche de uma derrota anterior.',
    featRule: { label: 'Lendária Exclusiva', req: 1, rule: 'Vencer uma revanche de derrota anterior (critério a confirmar).', prereq: 'Lendária #1 do Poatan (v0.4).' },
    hysteresis: 'Marco histórico de carreira; só perde o selo se sofrer nova virada em trilogia/revanche.'
  },
  poatan_cha: {
    id: 'poatan_cha', num: 'XXII', name: 'Chama', category: 'legendary', pillar: 'Lendária · Poatan',
    criterion: 'stat', statLink: 'fin', img: '', svg: 'flame',
    flavor: 'Conquista entre categorias e nocautes em sequência que transformam a arena em ritual.',
    featRule: { label: 'Lendária Exclusiva', req: 2, rule: 'Títulos e defesas dominantes em múltiplas divisões com vitórias contundentes.', prereq: 'Lendária #2 de Alex Poatan (exemplo de múltiplas lendárias).' },
    hysteresis: 'Trinca se perder o domínio nos confrontos de título.'
  }
};

/* ==================== PERFIS DOS LUTADORES (DADOS ILUSTRATIVOS PARA PROTÓTIPO) ==================== */
const FIGHTERS = {
  pqd: {
    id: 'pqd',
    name: 'PQD',
    fullName: 'Michael Oliveira',
    moniker: 'Ex-Paraquedista · Tema Militar',
    themeLabel: 'Militar · Pergaminho & Oliva',
    accent: '#cfa444',
    division: 'Peso Meio-Médio (77 kg)',
    record: 'Invicto no início de trajetória · Amostra UFC curta',
    stance: 'Destro · Boxe/Kickboxing',
    measurements: 'A conferir no UFCStats',
    sample: 'inicial',
    sampleText: 'Amostra Inicial (<5 lutas ou 60 min): cartas estatísticas travadas no máx. em Grau I.',
    heroImg: 'img/pqd_hero.jpg',
    summary: 'Atleta em ascensão no início da caminhada. Já mostrou faísca de poder com knockdown relâmpago de jab, mas a amostra curta impede pular degraus estatísticos.',
    presenterNote: 'A disciplina de quartel aparece na postura e no plano, e o jab que derrubou deu a faísca (1/3) do Toque da Morte. Quero vê-lo testado contra adversários que sobrevivam ao 1º round pra saber se o Atirador e o Estrategista se confirmam.',
    stats: [
      { key: 'kd15', label: 'Knockdowns / 15 min', value: 'Em avaliação (1:49)', pct: 74, pctLabel: 'Faísca (Amostra curta)', cardId: 'toq' },
      { key: 'acc', label: 'Precisão Golpes Sig.', value: 'A auditar (%)', pct: 64, pctLabel: 'Acima da mediana (prov.)', cardId: 'ati' },
      { key: 'str_def', label: 'Defesa de Golpes', value: 'A auditar (%)', pct: 68, pctLabel: 'Estável na trocação', cardId: 'fan' },
      { key: 'tdd', label: 'Defesa de Quedas (TDD)', value: 'A auditar (%)', pct: 58, pctLabel: 'Pouco testada ainda', cardId: 'mur' },
      { key: 'td', label: 'Quedas & Controle', value: 'A auditar', pct: 42, pctLabel: 'Jogo focado em pé', cardId: 'gra' },
      { key: 'fin', label: 'Taxa de Via Rápida', value: 'A auditar', pct: 76, pctLabel: 'Potencial explosivo', cardId: 'e_blitz' }
    ],
    timeline: [
      {
        title: 'Última luta no UFC · Nocaute relâmpago (1:49)',
        meta: 'UFC · Amostra curta (a conferir no UFCStats)',
        outcome: 'win',
        notes: 'Jab limpo produziu knockdown rápido e fechou a conta cedo. Como a amostra ainda é pequena, gera progresso sem liberar direto.',
        events: [
          { type: 'up', text: 'Faísca: I · O Toque da Morte (1/3 p/ Grau I)' },
          { type: 'up', text: 'X · A Disciplina mantida (Grau II)' }
        ]
      },
      {
        title: 'Entrada no Altar (Base de Carreira)',
        meta: 'Início do Modo Carreira',
        outcome: 'win',
        notes: 'A Disciplina entra no centro (1,1) como alicerce militar e revela as cartas vizinhas ortogonais no tabuleiro.',
        events: [
          { type: 'up', text: 'Reveladas vizinhas: Atirador, Lucidez, Toque, Mente Inquebrável' }
        ]
      }
    ],
    /* Grid 4 cols x 3 rows */
    altar: {
      est: { degree: 0, progress: 0, cracked: false, grid: [0, 0] },
      ati: { degree: 0, progress: 1, cracked: false, grid: [1, 0] },
      flu: { degree: 0, progress: 1, cracked: false, grid: [2, 0] },
      e_blitz: { degree: 0, progress: 1, cracked: false, grid: [3, 0] },
      luc: { degree: 0, progress: 0, cracked: false, grid: [0, 1] },
      dis: { degree: 2, progress: 1, cracked: false, grid: [1, 1] },
      toq: { degree: 0, progress: 1, cracked: false, grid: [2, 1] },
      fan: { degree: 0, progress: 0, cracked: false, grid: [3, 1] },
      tan: { degree: 0, progress: 0, cracked: false, grid: [0, 2] },
      pqd_men: { degree: 0, progress: 0, cracked: false, grid: [1, 2] },
      grn: { degree: 0, progress: 0, cracked: false, grid: [2, 2] },
      s_alvo: { degree: 0, progress: 0, cracked: false, purified: false, grid: [3, 2] }
    },
    legendaries: ['pqd_men']
  },

  prates: {
    id: 'prates',
    name: 'Prates',
    fullName: 'Carlos "The Nightmare" Prates',
    moniker: 'Rock’n’Roll & Tatuagens · Fighting Nerds',
    themeLabel: 'Noir Rock · Carvão & Carmesim',
    accent: '#d94a3d',
    division: 'Peso Meio-Médio (77 kg)',
    record: 'Sequência expressiva de nocautes · A auditar',
    stance: 'Canhoto · Muay Thai',
    measurements: 'A conferir no UFCStats',
    sample: 'consolidada',
    sampleText: 'Amostra Consolidada (números finais do índice de KD/15 min em verificação no UFCStats).',
    heroImg: 'img/prates_hero.jpg',
    summary: 'Trocador longo, frio e cruel quando machuca o rival. Carrega poder de nocaute em nível máximo junto com uma brecha defensiva que mantém o debate aceso.',
    presenterNote: 'Tem cara de vilão de filme: espera a abertura mínima e pune com crueldade. O ponto pra ficar de olho nas próximas lutas é a guarda quando o adversário encurta (S1 · O Alvo Fixo) e se o gás sustenta 5 rounds contra o topo da divisão.',
    stats: [
      { key: 'kd15', label: 'Knockdowns / 15 min', value: 'A conferir (Top histórico citado)', pct: 96, pctLabel: 'Top 5% estimado', cardId: 'toq' },
      { key: 'acc', label: 'Precisão Golpes Sig.', value: 'A auditar (%)', pct: 86, pctLabel: 'Top 15% estimado', cardId: 'ati' },
      { key: 'str_def', label: 'Defesa de Golpes', value: 'A auditar (%)', pct: 34, pctLabel: 'Zona de Alerta (Bottom)', cardId: 's_alvo', isLow: true },
      { key: 'tdd', label: 'Defesa de Quedas (TDD)', value: 'A auditar (%)', pct: 74, pctLabel: 'Sólida na grade', cardId: 'mur' },
      { key: 'td', label: 'Quedas & Controle', value: 'A auditar', pct: 28, pctLabel: 'Trocação pura', cardId: 'gra' },
      { key: 'fin', label: 'Taxa de Via Rápida', value: 'A auditar', pct: 93, pctLabel: 'Elite de definição', cardId: 'e_cruel' }
    ],
    timeline: [
      {
        title: 'Sequência no UFC · Nocautes em série pela via rápida',
        meta: 'UFC · Meio-médio (a conferir datas/odds no Tapology/BestFightOdds)',
        outcome: 'win',
        notes: 'Mão esquerda e joelhadas encerraram combates rapidamente. Mantém O Toque da Morte em Grau III e avança rumo à Blitz.',
        events: [
          { type: 'up', text: 'I · O Toque da Morte → Grau III (Épica)' },
          { type: 'up', text: 'E2 · A Crueldade → Épica Liberada' },
          { type: 'legend', text: 'XXI · A Nicotina → Lendária Ativa' }
        ]
      },
      {
        title: 'Exposição na trocação curta (Alerta defensivo)',
        meta: 'Análise de vídeo & métricas defensivas',
        outcome: 'loss',
        notes: 'Aceita trocas de risco na curta distância para achar o contragolpe — acende a Arcana Sombria S1 em Alerta.',
        events: [
          { type: 'shadow', text: 'S1 · O Alvo Fixo → Grau I (Alerta)' }
        ]
      }
    ],
    altar: {
      ati: { degree: 2, progress: 1, cracked: false, grid: [1, 0] },
      e_cruel: { degree: 1, progress: 3, cracked: false, grid: [2, 0] },
      e_blitz: { degree: 0, progress: 2, cracked: false, grid: [3, 0] },
      prates_pes: { degree: 0, progress: 2, cracked: false, grid: [0, 0] },
      toq: { degree: 3, progress: 3, cracked: false, grid: [1, 1] },
      flu: { degree: 2, progress: 1, cracked: false, grid: [2, 1] },
      s_alvo: { degree: 1, progress: 1, cracked: false, redemption: 0, purified: false, grid: [0, 1] },
      s_tanque: { degree: 0, progress: 0, cracked: false, redemption: 0, purified: false, grid: [3, 1] },
      prates_nic: { degree: 1, progress: 1, cracked: false, grid: [1, 2] },
      mur: { degree: 1, progress: 1, cracked: false, grid: [2, 2] },
      dis: { degree: 1, progress: 1, cracked: false, grid: [0, 2] },
      tan: { degree: 0, progress: 1, cracked: false, grid: [3, 2] }
    },
    legendaries: ['prates_nic', 'prates_pes']
  },

  poatan: {
    id: 'poatan',
    name: 'Poatan',
    fullName: 'Alex Pereira',
    moniker: 'Terra & Mata · Tema Visual Pataxó',
    themeLabel: 'Pataxó · Urucum, Basalto & Âmbar',
    accent: '#df903b',
    division: 'Peso Meio-Pesado (93 kg)',
    record: 'Duplo campeão · Múltiplas defesas · A auditar',
    stance: 'Destro · Kickboxing de elite',
    measurements: '1,93 m · A conferir no UFCStats',
    sample: 'consolidada',
    sampleText: 'Amostra Consolidada (carreira longa no mais alto nível com defesas de cinturão).',
    heroImg: 'img/poatan_hero.jpg',
    summary: 'Referência de poder e precisão. Usa nomenclatura própria nas cartas (A Mão de Pedra, O Arqueiro, A Tempestade, O Sangue Frio) — mantendo o tema indígena estritamente na identidade visual (cores e moldura), sem virar carta ou condição de jogo.',
    presenterNote: 'Exemplo perfeito de nomenclatura em dois níveis e de que nada é cravado em pedra: carrega A Mão de Pedra e O Arqueiro, tem duas Lendárias (A Revanche e Chama), está em Redenção contra o chão e tem O Granito trincado para debate.',
    aliases: {
      toq: {
        name: 'A Mão de Pedra',
        flavor: '"Poatan" vem do tupi ("mão forte"). Poder de derrubada inerente ao golpe (figurado, sem medição direta de força).'
      },
      ati: {
        name: 'O Arqueiro',
        img: 'img/arcana_arco_pataxo.jpg',
        svg: 'bow',
        flavor: 'Precisão acima de volume, ligada ao gesto do arco e flecha.'
      },
      e_blitz: {
        name: 'A Tempestade',
        flavor: 'Finalizar lutas em sequência, sem deixar o adversário respirar.'
      },
      luc: {
        name: 'O Sangue Frio',
        flavor: 'Manter a calma sob pressão e decidir bem quando a luta aperta.'
      }
    },
    stats: [
      { key: 'kd15', label: 'Knockdowns / 15 min', value: 'A conferir (Elite)', pct: 95, pctLabel: 'Top 5% estimado', cardId: 'toq' },
      { key: 'acc', label: 'Precisão Golpes Sig.', value: 'A auditar (%)', pct: 91, pctLabel: 'Top 10% estimado', cardId: 'ati' },
      { key: 'str_def', label: 'Defesa de Golpes', value: 'A auditar (%)', pct: 66, pctLabel: 'Pressão calculada', cardId: 'grn' },
      { key: 'tdd', label: 'Defesa de Quedas (TDD)', value: 'A auditar (%)', pct: 76, pctLabel: 'Evolução em Redenção', cardId: 's_presa' },
      { key: 'td', label: 'Quedas & Controle', value: 'A auditar', pct: 31, pctLabel: 'Foco absoluto em pé', cardId: 'gra' },
      { key: 'fin', label: 'Taxa de Via Rápida', value: 'A auditar', pct: 92, pctLabel: 'A Tempestade ativa', cardId: 'e_blitz' }
    ],
    timeline: [
      {
        title: 'Sequência de defesas no Meio-Pesado · "Chama"',
        meta: 'UFC · Main events de cinturão',
        outcome: 'win',
        notes: 'Consolida a segunda Lendária (Chama) e mantém A Tempestade (Blitz) e A Mão de Pedra no grau máximo.',
        events: [
          { type: 'legend', text: 'XXII · Chama → Lendária Ativa' },
          { type: 'up', text: 'E1 · A Tempestade (Blitz) → Épica Liberada' }
        ]
      },
      {
        title: 'Testes contra wrestlers e controle de grade',
        meta: 'Evolução tática recente',
        outcome: 'win',
        notes: 'Subiu a defesa de quedas e neutralizou investidas repetidas — abriu contagem de Redenção na carta S3.',
        events: [
          { type: 'up', text: '✦ Redenção 1/2: S3 · A Presa no Chão' },
          { type: 'up', text: 'VI · A Muralha → Grau II (Rara)' }
        ]
      },
      {
        title: 'Batalhas no Peso Médio · Revanche e transições',
        meta: 'Histórico de categoria',
        outcome: 'loss',
        notes: 'Nocaute sofrido deixou alerta de histerese em O Granito (hoje Trincada), mas a resposta imediata selou XXI · A Revanche.',
        events: [
          { type: 'crack', text: '⚡ VIII · O Granito entrou em estado Trincada (Em Risco)' },
          { type: 'legend', text: 'XXI · A Revanche → Lendária Ativa' }
        ]
      }
    ],
    altar: {
      est: { degree: 2, progress: 1, cracked: false, grid: [0, 0] },
      ati: { degree: 3, progress: 3, cracked: false, grid: [1, 0] },
      e_blitz: { degree: 1, progress: 3, cracked: false, grid: [2, 0] },
      poatan_cha: { degree: 1, progress: 2, cracked: false, grid: [3, 0] },
      mur: { degree: 2, progress: 1, cracked: false, grid: [0, 1] },
      toq: { degree: 3, progress: 3, cracked: false, grid: [1, 1] },
      grn: { degree: 2, progress: 1, cracked: true, grid: [2, 1] },
      s_presa: { degree: 1, progress: 1, cracked: false, redemption: 1, purified: false, grid: [3, 1] },
      dis: { degree: 2, progress: 2, cracked: false, grid: [0, 2] },
      poatan_rev: { degree: 1, progress: 1, cracked: false, grid: [1, 2] },
      luc: { degree: 2, progress: 1, cracked: false, grid: [2, 2] },
      e_guerra: { degree: 0, progress: 1, cracked: false, grid: [3, 2] }
    },
    legendaries: ['poatan_rev', 'poatan_cha']
  }
};
