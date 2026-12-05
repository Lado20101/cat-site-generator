(() => {
  const PALETTES = [
    {
      id: 'latte',
      name: 'Тёплый латте',
      bgTop: '#fdf8f4',
      bgBottom: '#f6e7de',
      ink: '#3c2822',
      inkMuted: '#765c53',
      accent: '#c96873',
      accentDark: '#a84d58',
      cardBg: 'rgba(255, 252, 249, 0.92)'
    },
    {
      id: 'peach',
      name: 'Мягкий персик',
      bgTop: '#fff7f2',
      bgBottom: '#fbe1d3',
      ink: '#40261e',
      inkMuted: '#7e594d',
      accent: '#d4745f',
      accentDark: '#b35542',
      cardBg: 'rgba(255, 252, 248, 0.93)'
    },
    {
      id: 'sage',
      name: 'Уютный шалфей',
      bgTop: '#f5f8f4',
      bgBottom: '#e4ede2',
      ink: '#243228',
      inkMuted: '#586d5e',
      accent: '#6f967b',
      accentDark: '#52785e',
      cardBg: 'rgba(252, 255, 251, 0.92)'
    },
    {
      id: 'rose',
      name: 'Пыльная роза',
      bgTop: '#fcf5f7',
      bgBottom: '#f2dfe5',
      ink: '#3a222b',
      inkMuted: '#75535f',
      accent: '#be6279',
      accentDark: '#99465b',
      cardBg: 'rgba(255, 251, 252, 0.92)'
    }
  ];

  const COAT_PRESETS = [
    { id: 'cream', label: 'Кремовый', color: '#f5dccb' },
    { id: 'peach', label: 'Персиковый', color: '#f7cfb6' },
    { id: 'ginger', label: 'Рыжий', color: '#f3be8d' },
    { id: 'grey', label: 'Серый', color: '#dcd9d6' },
    { id: 'cocoa', label: 'Какао', color: '#d7bcae' },
    { id: 'milk', label: 'Молочный', color: '#f8f2ec' }
  ];

  const FACE_OPTIONS = [
    { id: 'happy', label: 'Милый взгляд' },
    { id: 'squint', label: 'Жмурится' },
    { id: 'wink', label: 'Подмигивает' },
    { id: 'sleepy', label: 'Сонный' }
  ];

  const ACCESSORY_OPTIONS = [
    { id: 'none', label: 'Без аксессуара' },
    { id: 'heart', label: 'Сердечко сверху' },
    { id: 'bow', label: 'Бантик' },
    { id: 'scarf', label: 'Уютный шарфик' },
    { id: 'tea', label: 'Кружка чая' },
    { id: 'crown', label: 'Маленькая корона' }
  ];

  const DEFAULT_CONFIG = {
    paletteId: 'latte',
    eyebrow: 'Маленький сюрприз просто так',
    introTitle: 'Котики для моего котёнка',
    introSubtitle: 'Без особого повода — просто захотелось тебя порадовать.',
    openCta: 'Открыть сюрприз',
    cardTag: 'Для моего котёнка',
    cardTitle: 'Люблю тебя',
    cardMessage:
      'Просто хотел напомнить, что рядом с тобой всё становится теплее и спокойнее.\nСобрал для тебя маленьких котиков, с которыми можно поиграть в любой момент.',
    signature: '',
    cats: [
      {
        id: 'cat-1',
        name: 'Сонный котик',
        note: 'С тобой всегда спокойно и уютно',
        color: '#f5dccb',
        face: 'happy',
        accessory: 'heart',
        reaction: 'Мур-мур, это очень приятно'
      },
      {
        id: 'cat-2',
        name: 'Чайный котик',
        note: 'Согревает лучше любого пледа',
        color: '#dcd9d6',
        face: 'squint',
        accessory: 'tea',
        reaction: 'Делится тёплым чаем и мурчанием'
      },
      {
        id: 'cat-3',
        name: 'Мурчащий котик',
        note: 'Просто люблю тебя и всё тут',
        color: '#f3be8d',
        face: 'wink',
        accessory: 'scarf',
        reaction: 'Подмигивает и шлёт обнимашки'
      },
      {
        id: 'cat-4',
        name: 'Котик-обнимашка',
        note: 'Обнять бы тебя прямо сейчас',
        color: '#d7bcae',
        face: 'sleepy',
        accessory: 'bow',
        reaction: 'Свернулся клубочком рядышком'
      }
    ],
    actions: [
      {
        id: 'pet',
        label: 'Погладить',
        enabled: true,
        response: 'Котик зажмурился и тихо замурчал'
      },
      {
        id: 'feed',
        label: 'Дать рыбку',
        enabled: true,
        response: 'Котик с удовольствием схрумкал угощение'
      },
      {
        id: 'hug',
        label: 'Обнять',
        enabled: true,
        response: 'Тёплые объятия переданы адресату'
      },
      {
        id: 'play',
        label: 'Дать клубочек',
        enabled: true,
        response: 'Котик весело катает клубок по комнате'
      }
    ],
    secretEnabled: true,
    secretThreshold: 4,
    secretTitle: 'Маленький секрет',
    secretText: 'Ты делаешь каждый мой день светлее. Спасибо, что ты есть.'
  };

  let config = clone(DEFAULT_CONFIG);
  let selectedCatIndex = 0;

  // DOM
  const viewerShell = document.getElementById('viewer-shell');
  const viewerFrame = document.getElementById('viewer-frame');
  const openEditorFromViewer = document.getElementById('open-editor-from-viewer');
  const builderShell = document.getElementById('builder-shell');

  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
  const paletteGrid = document.getElementById('palette-grid');

  const cfgEyebrow = document.getElementById('cfg-eyebrow');
  const cfgIntroTitle = document.getElementById('cfg-intro-title');
  const cfgIntroSubtitle = document.getElementById('cfg-intro-subtitle');
  const cfgOpenCta = document.getElementById('cfg-open-cta');
  const cfgCardTag = document.getElementById('cfg-card-tag');
  const cfgCardTitle = document.getElementById('cfg-card-title');
  const cfgCardMessage = document.getElementById('cfg-card-message');
  const cfgSignature = document.getElementById('cfg-signature');

  const catsList = document.getElementById('cats-list');
  const addCatBtn = document.getElementById('add-cat-btn');
  const deleteCatBtn = document.getElementById('delete-cat-btn');
  const catEditorTitle = document.getElementById('cat-editor-title');
  const catNameInput = document.getElementById('cat-name');
  const catNoteInput = document.getElementById('cat-note');
  const catCoatSelect = document.getElementById('cat-coat');
  const catFaceSelect = document.getElementById('cat-face');
  const catAccessorySelect = document.getElementById('cat-accessory');
  const catCustomColor = document.getElementById('cat-custom-color');
  const catReactionInput = document.getElementById('cat-reaction');

  const actionsConfigList = document.getElementById('actions-config-list');
  const cfgSecretEnabled = document.getElementById('cfg-secret-enabled');
  const secretFields = document.getElementById('secret-fields');
  const cfgSecretThreshold = document.getElementById('cfg-secret-threshold');
  const cfgSecretTitle = document.getElementById('cfg-secret-title');
  const cfgSecretText = document.getElementById('cfg-secret-text');

  const htmlOutput = document.getElementById('html-output');
  const previewFrame = document.getElementById('preview-frame');
  const previewFrameWrap = document.getElementById('preview-frame-wrap');
  const previewDesktopBtn = document.getElementById('preview-desktop-btn');
  const previewMobileBtn = document.getElementById('preview-mobile-btn');
  const previewRestartBtn = document.getElementById('preview-restart-btn');
  const previewOpenTabBtn = document.getElementById('preview-open-tab-btn');

  const resetBtn = document.getElementById('reset-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const downloadBtn = document.getElementById('download-btn');
  const exportDownloadBtn = document.getElementById('export-download-btn');
  const exportCopyHtmlBtn = document.getElementById('export-copy-html-btn');
  const exportCopyLinkBtn = document.getElementById('export-copy-link-btn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function encodeConfig(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeConfig(token) {
    try {
      let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) base64 += '=';
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (!parsed || !Array.isArray(parsed.cats) || parsed.cats.length === 0) return null;
      return Object.assign(clone(DEFAULT_CONFIG), parsed);
    } catch {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shadeHex(hex, amount) {
    const clean = (hex || '#f5dccb').replace('#', '');
    if (clean.length !== 6) return '#d8b49d';
    const num = parseInt(clean, 16);
    const clamp = (v) => Math.max(0, Math.min(255, v));
    const r = clamp((num >> 16) + amount);
    const g = clamp(((num >> 8) & 0xff) + amount);
    const b = clamp((num & 0xff) + amount);
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  function renderCatSvgMarkup(cat, size = 132) {
    const fur = cat.color || '#f5dccb';
    const earOuter = shadeHex(fur, -16);
    const pawFill = shadeHex(fur, 18);

    let eyesMarkup = '';
    if (cat.face === 'squint') {
      eyesMarkup = `
        <path d="M67 77 Q73 71 79 77" fill="none" stroke="#442d24" stroke-width="2.8" stroke-linecap="round" />
        <path d="M101 77 Q107 71 113 77" fill="none" stroke="#442d24" stroke-width="2.8" stroke-linecap="round" />`;
    } else if (cat.face === 'wink') {
      eyesMarkup = `
        <circle cx="73" cy="77" r="4.2" fill="#442d24" />
        <circle cx="71.6" cy="75.5" r="1.3" fill="#ffffff" />
        <path d="M101 77 Q107 71 113 77" fill="none" stroke="#442d24" stroke-width="2.8" stroke-linecap="round" />`;
    } else if (cat.face === 'sleepy') {
      eyesMarkup = `
        <path d="M67 78 Q73 82 79 78" fill="none" stroke="#442d24" stroke-width="2.6" stroke-linecap="round" />
        <path d="M101 78 Q107 82 113 78" fill="none" stroke="#442d24" stroke-width="2.6" stroke-linecap="round" />`;
    } else {
      eyesMarkup = `
        <circle cx="73" cy="77" r="4.3" fill="#442d24" />
        <circle cx="107" cy="77" r="4.3" fill="#442d24" />
        <circle cx="71.5" cy="75.5" r="1.4" fill="#ffffff" />
        <circle cx="105.5" cy="75.5" r="1.4" fill="#ffffff" />`;
    }

    let accessoryMarkup = '';
    if (cat.accessory === 'heart') {
      accessoryMarkup = `<path d="M90 25 C90 20, 82 18.5, 82 24 C82 28.5, 90 33, 90 33 C90 33, 98 28.5, 98 24 C98 18.5, 90 20, 90 25 Z" fill="#d96b78" />`;
    } else if (cat.accessory === 'bow') {
      accessoryMarkup = `
        <g transform="translate(116 44) rotate(14)">
          <polygon points="0,0 -10,-6 -10,6" fill="#d96b78" />
          <polygon points="0,0 10,-6 10,6" fill="#d96b78" />
          <circle cx="0" cy="0" r="3" fill="#b94f5c" />
        </g>`;
    } else if (cat.accessory === 'scarf') {
      accessoryMarkup = `
        <rect x="52" y="106" width="76" height="12" rx="6" fill="#d96b78" />
        <path d="M106 112 L118 130 L103 130 Z" fill="#c35764" />`;
    } else if (cat.accessory === 'tea') {
      accessoryMarkup = `
        <g transform="translate(128 98)">
          <rect x="0" y="6" width="22" height="18" rx="5" fill="#fffaf6" stroke="#c89e8c" stroke-width="2" />
          <path d="M22 10 C28 10, 28 19, 22 19" fill="none" stroke="#c89e8c" stroke-width="2" />
          <path d="M7 2 Q5 -3 8 -6 M14 2 Q12 -3 15 -6" fill="none" stroke="#c89e8c" stroke-width="1.6" stroke-linecap="round" />
        </g>`;
    } else if (cat.accessory === 'crown') {
      accessoryMarkup = `<polygon points="75,42 80,26 90,36 100,26 105,42" fill="#e6b86a" stroke="#c99642" stroke-width="1.8" stroke-linejoin="round" />`;
    }

    const h = Math.round(size * 0.8);
    return `
      <svg viewBox="0 0 180 144" width="${size}" height="${h}" aria-hidden="true">
        <ellipse cx="90" cy="128" rx="54" ry="9" fill="rgba(110, 74, 58, 0.1)" />
        <path d="M52 62 L44 26 L75 46 Z" fill="${earOuter}" stroke="${shadeHex(earOuter, -12)}" stroke-width="2" stroke-linejoin="round" />
        <path d="M128 62 L136 26 L105 46 Z" fill="${earOuter}" stroke="${shadeHex(earOuter, -12)}" stroke-width="2" stroke-linejoin="round" />
        <path d="M53 56 L49 35 L69 47 Z" fill="#f3b7b7" />
        <path d="M127 56 L131 35 L111 47 Z" fill="#f3b7b7" />
        <ellipse cx="90" cy="82" rx="46" ry="38" fill="${fur}" />
        <ellipse cx="62" cy="89" rx="7" ry="4.5" fill="#f0a8a8" opacity="0.52" />
        <ellipse cx="118" cy="89" rx="7" ry="4.5" fill="#f0a8a8" opacity="0.52" />
        ${eyesMarkup}
        <polygon points="86,86 94,86 90,91" fill="#d97b82" />
        <path d="M90 91 Q85 96 81 93 M90 91 Q95 96 99 93" fill="none" stroke="#442d24" stroke-width="2.2" stroke-linecap="round" />
        <path d="M46 82 L32 79 M45 88 L31 90 M134 82 L148 79 M135 88 L149 90" stroke="#9d7361" stroke-width="1.8" stroke-linecap="round" opacity="0.55" />
        <ellipse cx="68" cy="117" rx="13" ry="8" fill="${pawFill}" stroke="${earOuter}" stroke-width="1.5" />
        <ellipse cx="112" cy="117" rx="13" ry="8" fill="${pawFill}" stroke="${earOuter}" stroke-width="1.5" />
        ${accessoryMarkup}
      </svg>`;
  }

  function generateSiteHtml(cfg) {
    const palette = PALETTES.find((p) => p.id === cfg.paletteId) || PALETTES[0];
    const cats = cfg.cats.length ? cfg.cats : DEFAULT_CONFIG.cats;
    const heroCat = cats[0];
    const enabledActions = (cfg.actions || []).filter((a) => a.enabled);
    const hasSignature = Boolean((cfg.signature || '').trim());

    const catSvgsMap = {};
    cats.forEach((cat) => {
      catSvgsMap[cat.id] = {
        large: renderCatSvgMarkup(cat, 160),
        small: renderCatSvgMarkup(cat, 82)
      };
    });

    const cardsHtml = cats
      .map(
        (cat, index) => `
          <button class="cat-card${index === 0 ? ' selected' : ''}" type="button" data-cat-id="${escapeHtml(cat.id)}">
            <span class="mini-cat-wrap">${catSvgsMap[cat.id].small}</span>
            <span class="cat-card-title">${escapeHtml(cat.name)}</span>
            <span class="cat-card-note">${escapeHtml(cat.note)}</span>
          </button>`
      )
      .join('');

    const actionsHtml = enabledActions
      .map(
        (act) => `
          <button class="action-btn" type="button" data-action-id="${escapeHtml(act.id)}">${escapeHtml(act.label)}</button>`
      )
      .join('');

    const runtimeData = {
      cats: cats.map((c) => ({
        id: c.id,
        name: c.name,
        reaction: c.reaction || 'Мур-мур',
        svg: catSvgsMap[c.id].large
      })),
      actions: enabledActions,
      secretEnabled: Boolean(cfg.secretEnabled),
      secretThreshold: Math.max(1, Number(cfg.secretThreshold) || 4),
      secretTitle: cfg.secretTitle || '',
      secretText: cfg.secretText || ''
    };

    const safeJson = JSON.stringify(runtimeData).replace(/</g, '\\u003c');

    return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(cfg.introTitle || 'Котики')}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-top: ${palette.bgTop};
      --bg-bottom: ${palette.bgBottom};
      --ink: ${palette.ink};
      --ink-muted: ${palette.inkMuted};
      --accent: ${palette.accent};
      --accent-dark: ${palette.accentDark};
      --card-bg: ${palette.cardBg};
      --card-border: rgba(130, 95, 80, 0.18);
      --shadow-lg: 0 22px 54px rgba(80, 52, 40, 0.12);
      --shadow-md: 0 10px 24px rgba(80, 52, 40, 0.08);
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; min-height: 100%; }
    body {
      font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: var(--ink);
      background: linear-gradient(165deg, var(--bg-top) 0%, var(--bg-bottom) 100%);
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
    }
    #ambient-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }
    .stage {
      position: relative;
      z-index: 10;
      flex: 1;
      display: grid;
      place-items: center;
      padding: 36px 20px;
    }
    .panel {
      width: 100%;
      max-width: 600px;
      text-align: center;
      animation: fadeSlide 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .panel[hidden] { display: none; }
    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .eyebrow {
      margin: 0 0 8px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent-dark);
    }
    .hero-title {
      margin: 0;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(34px, 6.5vw, 52px);
      line-height: 1.06;
    }
    .hero-subtitle {
      margin: 12px 0 28px;
      font-size: 15.5px;
      color: var(--ink-muted);
    }
    .intro-btn {
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
    }
    .intro-card {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      padding: 26px 34px;
      border-radius: 28px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow-lg);
      transition: transform 0.25s ease;
    }
    .intro-btn:hover .intro-card { transform: translateY(-4px); }
    .open-cta {
      padding: 12px 26px;
      border-radius: 999px;
      background: var(--accent);
      color: #fff;
      font-size: 15px;
      font-weight: 600;
    }
    .cozy-card {
      padding: 32px 26px 26px;
      border-radius: 28px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow-lg);
    }
    .card-tag {
      display: inline-block;
      margin: 0 0 10px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(197, 101, 112, 0.12);
      color: var(--accent-dark);
      font-size: 12.5px;
      font-weight: 700;
    }
    .love-title {
      margin: 0 0 12px;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(34px, 6vw, 46px);
      line-height: 1.06;
    }
    .love-message {
      margin: 0 auto 22px;
      max-width: 470px;
      font-size: 15.5px;
      line-height: 1.65;
      color: var(--ink-muted);
      white-space: pre-line;
    }
    .petting-zone {
      padding: 18px 16px;
      margin-bottom: 22px;
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.62);
      border: 1px solid var(--card-border);
    }
    .active-cat-name {
      margin: 0 0 4px;
      font-size: 13px;
      font-weight: 700;
      color: var(--accent-dark);
    }
    .cat-stage-btn {
      border: 0;
      padding: 4px 12px;
      background: transparent;
      cursor: pointer;
      transition: transform 0.16s ease;
    }
    .cat-stage-btn:active { transform: scale(0.95); }
    .cat-stage-btn.bounce { animation: bounceCat 0.36s ease; }
    @keyframes bounceCat {
      0% { transform: scale(1); }
      35% { transform: scale(1.06, 0.95); }
      70% { transform: scale(0.98, 1.03); }
      100% { transform: scale(1); }
    }
    .actions-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin: 10px 0 12px;
    }
    .action-btn {
      border: 1px solid var(--card-border);
      border-radius: 999px;
      padding: 8px 15px;
      background: #fff;
      color: var(--ink);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }
    .action-btn:hover {
      transform: translateY(-1px);
      border-color: var(--accent);
      background: #fff8f7;
    }
    .status-line {
      margin: 0;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink);
    }
    .status-count {
      margin: 4px 0 0;
      font-size: 12.5px;
      color: var(--ink-muted);
    }
    .secret-box {
      margin-bottom: 20px;
      padding: 15px 16px;
      border-radius: 18px;
      border: 1px dashed var(--accent);
      background: rgba(255, 250, 248, 0.95);
      animation: fadeSlide 0.4s ease;
    }
    .secret-box[hidden] { display: none; }
    .secret-box strong {
      display: block;
      margin-bottom: 4px;
      font-size: 14px;
      color: var(--accent-dark);
    }
    .secret-box p {
      margin: 0;
      font-size: 14px;
      line-height: 1.5;
      color: var(--ink-muted);
    }
    .cats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .cat-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 14px 12px;
      border-radius: 18px;
      border: 1px solid var(--card-border);
      background: #fffdfb;
      color: var(--ink);
      font: inherit;
      text-align: center;
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .cat-card:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      box-shadow: var(--shadow-md);
    }
    .cat-card.selected {
      border-color: var(--accent);
      background: rgba(255, 247, 246, 0.95);
    }
    .cat-card-title { font-size: 14px; font-weight: 700; }
    .cat-card-note { font-size: 12.5px; line-height: 1.4; color: var(--ink-muted); }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: ${hasSignature ? 'space-between' : 'center'};
      gap: 12px;
      padding-top: 12px;
      border-top: 1px solid rgba(130, 95, 80, 0.14);
    }
    .signature {
      margin: 0;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 22px;
    }
    .btn-subtle {
      border: 0;
      padding: 9px 16px;
      border-radius: 999px;
      background: rgba(114, 91, 82, 0.11);
      color: var(--ink-muted);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .float-heart {
      position: fixed;
      pointer-events: none;
      z-index: 40;
      animation: floatUp 0.9s ease-out forwards;
    }
    @keyframes floatUp {
      0% { opacity: 0.95; transform: translate(-50%, 0) scale(0.7); }
      100% { opacity: 0; transform: translate(-50%, -56px) scale(1.15); }
    }
    @media (max-width: 540px) {
      .cozy-card { padding: 24px 16px 20px; }
      .cats-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <canvas id="ambient-canvas" aria-hidden="true"></canvas>
  <main class="stage">
    <section id="intro-stage" class="panel">
      ${cfg.eyebrow ? `<p class="eyebrow">${escapeHtml(cfg.eyebrow)}</p>` : ''}
      <h1 class="hero-title">${escapeHtml(cfg.introTitle)}</h1>
      ${cfg.introSubtitle ? `<p class="hero-subtitle">${escapeHtml(cfg.introSubtitle)}</p>` : ''}
      <button id="open-btn" class="intro-btn" type="button">
        <span class="intro-card">
          ${catSvgsMap[heroCat.id].large}
          <span class="open-cta">${escapeHtml(cfg.openCta || 'Открыть')}</span>
        </span>
      </button>
    </section>

    <section id="main-stage" class="panel" hidden>
      <article class="cozy-card">
        ${cfg.cardTag ? `<p class="card-tag">${escapeHtml(cfg.cardTag)}</p>` : ''}
        <h2 class="love-title">${escapeHtml(cfg.cardTitle)}</h2>
        ${cfg.cardMessage ? `<p class="love-message">${escapeHtml(cfg.cardMessage)}</p>` : ''}

        <div class="petting-zone">
          <p class="active-cat-name" id="active-cat-name">${escapeHtml(heroCat.name)}</p>
          <button id="cat-stage-btn" class="cat-stage-btn" type="button" aria-label="Взаимодействовать с котиком">
            ${catSvgsMap[heroCat.id].large}
          </button>
          ${actionsHtml ? `<div class="actions-row">${actionsHtml}</div>` : ''}
          <p class="status-line" id="status-line">Выберите действие или нажмите на котика</p>
          <p class="status-count" id="status-count">Взаимодействий: 0</p>
        </div>

        <div id="secret-box" class="secret-box" hidden>
          <strong>${escapeHtml(cfg.secretTitle)}</strong>
          <p>${escapeHtml(cfg.secretText)}</p>
        </div>

        <div class="cats-grid">${cardsHtml}</div>

        <div class="card-footer">
          ${hasSignature ? `<p class="signature">${escapeHtml(cfg.signature)}</p>` : ''}
          <button id="back-btn" class="btn-subtle" type="button">Свернуть</button>
        </div>
      </article>
    </section>
  </main>

  <script>
    (() => {
      const DATA = ${safeJson};
      const introStage = document.getElementById('intro-stage');
      const mainStage = document.getElementById('main-stage');
      const openBtn = document.getElementById('open-btn');
      const backBtn = document.getElementById('back-btn');
      const activeCatName = document.getElementById('active-cat-name');
      const catStageBtn = document.getElementById('cat-stage-btn');
      const statusLine = document.getElementById('status-line');
      const statusCount = document.getElementById('status-count');
      const secretBox = document.getElementById('secret-box');
      const catCards = Array.from(document.querySelectorAll('.cat-card'));
      const actionBtns = Array.from(document.querySelectorAll('.action-btn'));

      let activeCat = DATA.cats[0];
      let count = 0;

      function spawnHeart(x, y) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', '20');
        svg.setAttribute('height', '20');
        svg.classList.add('float-heart');
        svg.style.left = x + 'px';
        svg.style.top = y + 'px';
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', 'M12 21s-7.5-4.7-7.5-10.2C4.5 7.5 7.1 5 10 5c1.7 0 2 1 2 1s.3-1 2-1c2.9 0 5.5 2.5 5.5 5.8C19.5 16.3 12 21 12 21z');
        p.setAttribute('fill', '${palette.accent}');
        svg.appendChild(p);
        document.body.appendChild(svg);
        setTimeout(() => svg.remove(), 900);
      }

      function triggerReaction(text, event) {
        count += 1;
        statusLine.textContent = text;
        statusCount.textContent = 'Взаимодействий: ' + count;
        catStageBtn.classList.remove('bounce');
        void catStageBtn.offsetWidth;
        catStageBtn.classList.add('bounce');
        const r = catStageBtn.getBoundingClientRect();
        const x = (event && event.clientX) || (r.left + r.width / 2);
        const y = (event && event.clientY) || (r.top + 30);
        spawnHeart(x, y);
        if (DATA.secretEnabled && count >= DATA.secretThreshold) {
          secretBox.hidden = false;
        }
      }

      openBtn.addEventListener('click', () => {
        introStage.hidden = true;
        mainStage.hidden = false;
      });

      backBtn.addEventListener('click', () => {
        mainStage.hidden = true;
        introStage.hidden = false;
      });

      catStageBtn.addEventListener('click', (e) => {
        triggerReaction(activeCat.reaction, e);
      });

      actionBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          const act = DATA.actions.find((a) => a.id === btn.dataset.actionId);
          triggerReaction(act ? act.response : activeCat.reaction, e);
        });
      });

      catCards.forEach((card) => {
        card.addEventListener('click', (e) => {
          const found = DATA.cats.find((c) => c.id === card.dataset.catId);
          if (!found) return;
          activeCat = found;
          activeCatName.textContent = found.name;
          catStageBtn.innerHTML = found.svg;
          catCards.forEach((item) => item.classList.remove('selected'));
          card.classList.add('selected');
          triggerReaction(found.reaction, e);
        });
      });

      const canvas = document.getElementById('ambient-canvas');
      const ctx = canvas.getContext('2d');
      const dots = [];
      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function initDots() {
        dots.length = 0;
        for (let i = 0; i < 16; i += 1) {
          dots.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 2.5 + Math.random() * 3,
            vy: 0.16 + Math.random() * 0.25,
            d: Math.random() * Math.PI * 2,
            a: 0.1 + Math.random() * 0.14
          });
        }
      }
      function tick() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const p of dots) {
          p.y -= p.vy;
          p.d += 0.012;
          if (p.y < -15) { p.y = window.innerHeight + 15; p.x = Math.random() * window.innerWidth; }
          ctx.fillStyle = 'rgba(197, 101, 112, ' + p.a + ')';
          ctx.beginPath();
          ctx.arc(p.x + Math.sin(p.d) * 9, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(tick);
      }
      window.addEventListener('resize', () => { resize(); initDots(); });
      resize();
      initDots();
      tick();
    })();
  </script>
</body>
</html>`;
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('c', encodeConfig(config));
    return url.toString();
  }

  function renderPalettes() {
    paletteGrid.innerHTML = '';
    PALETTES.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-card' + (config.paletteId === p.id ? ' active' : '');
      btn.innerHTML = `<span class="palette-swatch" style="background:${p.accent}"></span><span>${p.name}</span>`;
      btn.addEventListener('click', () => {
        config.paletteId = p.id;
        renderPalettes();
        refreshOutput();
      });
      paletteGrid.appendChild(btn);
    });
  }

  function renderSelectOptions() {
    catCoatSelect.innerHTML =
      COAT_PRESETS.map((c) => `<option value="${c.color}">${c.label}</option>`).join('') +
      '<option value="custom">Свой цвет</option>';
    catFaceSelect.innerHTML = FACE_OPTIONS.map((f) => `<option value="${f.id}">${f.label}</option>`).join('');
    catAccessorySelect.innerHTML = ACCESSORY_OPTIONS.map((a) => `<option value="${a.id}">${a.label}</option>`).join('');
  }

  function renderCatsList() {
    catsList.innerHTML = '';
    if (selectedCatIndex >= config.cats.length) {
      selectedCatIndex = Math.max(0, config.cats.length - 1);
    }

    config.cats.forEach((cat, idx) => {
      const row = document.createElement('div');
      row.className = 'cat-item' + (idx === selectedCatIndex ? ' active' : '');
      row.innerHTML = `
        <div class="cat-item-left">
          <span class="cat-dot" style="background:${cat.color}"></span>
          <span class="cat-item-name">${escapeHtml(cat.name || 'Котик')}</span>
        </div>
        ${idx === 0 ? '<span class="cat-item-badge">Главный</span>' : ''}
      `;
      row.addEventListener('click', () => {
        selectedCatIndex = idx;
        renderCatsList();
        populateCatEditor();
      });
      catsList.appendChild(row);
    });

    deleteCatBtn.disabled = config.cats.length <= 1;
    deleteCatBtn.style.opacity = config.cats.length <= 1 ? '0.45' : '1';
  }

  function populateCatEditor() {
    const cat = config.cats[selectedCatIndex];
    if (!cat) return;
    catEditorTitle.textContent = `Редактирование: ${cat.name || 'Котик'}`;
    catNameInput.value = cat.name;
    catNoteInput.value = cat.note;
    catFaceSelect.value = cat.face;
    catAccessorySelect.value = cat.accessory;
    catCustomColor.value = cat.color;
    catReactionInput.value = cat.reaction || '';

    const presetMatch = COAT_PRESETS.find((c) => c.color.toLowerCase() === (cat.color || '').toLowerCase());
    catCoatSelect.value = presetMatch ? presetMatch.color : 'custom';
  }

  function renderActionsConfig() {
    actionsConfigList.innerHTML = '';
    config.actions.forEach((act) => {
      const card = document.createElement('div');
      card.className = 'action-config-card';

      const toggleLabel = document.createElement('label');
      toggleLabel.className = 'toggle-row';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = act.enabled;
      checkbox.addEventListener('change', () => {
        act.enabled = checkbox.checked;
        refreshOutput();
      });
      const titleSpan = document.createElement('span');
      titleSpan.textContent = act.label;
      toggleLabel.append(checkbox, titleSpan);

      const labelField = document.createElement('label');
      labelField.className = 'field';
      labelField.innerHTML = '<span>Название кнопки</span>';
      const labelInput = document.createElement('input');
      labelInput.type = 'text';
      labelInput.maxLength = 30;
      labelInput.value = act.label;
      labelInput.addEventListener('input', () => {
        act.label = labelInput.value;
        titleSpan.textContent = act.label || 'Действие';
        refreshOutput();
      });
      labelField.appendChild(labelInput);

      const respField = document.createElement('label');
      respField.className = 'field';
      respField.innerHTML = '<span>Реакция котика</span>';
      const respInput = document.createElement('input');
      respInput.type = 'text';
      respInput.maxLength = 70;
      respInput.value = act.response;
      respInput.addEventListener('input', () => {
        act.response = respInput.value;
        refreshOutput();
      });
      respField.appendChild(respInput);

      card.append(toggleLabel, labelField, respField);
      actionsConfigList.appendChild(card);
    });
  }

  function populateTextFields() {
    cfgEyebrow.value = config.eyebrow;
    cfgIntroTitle.value = config.introTitle;
    cfgIntroSubtitle.value = config.introSubtitle;
    cfgOpenCta.value = config.openCta;
    cfgCardTag.value = config.cardTag;
    cfgCardTitle.value = config.cardTitle;
    cfgCardMessage.value = config.cardMessage;
    cfgSignature.value = config.signature;

    cfgSecretEnabled.checked = config.secretEnabled;
    secretFields.hidden = !config.secretEnabled;
    cfgSecretThreshold.value = config.secretThreshold;
    cfgSecretTitle.value = config.secretTitle;
    cfgSecretText.value = config.secretText;
  }

  function refreshOutput() {
    const html = generateSiteHtml(config);
    previewFrame.srcdoc = html;
    htmlOutput.value = html;
  }

  function bindTextInputs() {
    const map = [
      [cfgEyebrow, 'eyebrow'],
      [cfgIntroTitle, 'introTitle'],
      [cfgIntroSubtitle, 'introSubtitle'],
      [cfgOpenCta, 'openCta'],
      [cfgCardTag, 'cardTag'],
      [cfgCardTitle, 'cardTitle'],
      [cfgCardMessage, 'cardMessage'],
      [cfgSignature, 'signature'],
      [cfgSecretTitle, 'secretTitle'],
      [cfgSecretText, 'secretText']
    ];

    map.forEach(([el, key]) => {
      el.addEventListener('input', () => {
        config[key] = el.value;
        refreshOutput();
      });
    });

    cfgSecretEnabled.addEventListener('change', () => {
      config.secretEnabled = cfgSecretEnabled.checked;
      secretFields.hidden = !config.secretEnabled;
      refreshOutput();
    });

    cfgSecretThreshold.addEventListener('input', () => {
      config.secretThreshold = Math.max(1, Number(cfgSecretThreshold.value) || 1);
      refreshOutput();
    });
  }

  function bindCatEditor() {
    catNameInput.addEventListener('input', () => {
      const cat = config.cats[selectedCatIndex];
      cat.name = catNameInput.value;
      catEditorTitle.textContent = `Редактирование: ${cat.name || 'Котик'}`;
      renderCatsList();
      refreshOutput();
    });

    catNoteInput.addEventListener('input', () => {
      config.cats[selectedCatIndex].note = catNoteInput.value;
      refreshOutput();
    });

    catReactionInput.addEventListener('input', () => {
      config.cats[selectedCatIndex].reaction = catReactionInput.value;
      refreshOutput();
    });

    catFaceSelect.addEventListener('change', () => {
      config.cats[selectedCatIndex].face = catFaceSelect.value;
      refreshOutput();
    });

    catAccessorySelect.addEventListener('change', () => {
      config.cats[selectedCatIndex].accessory = catAccessorySelect.value;
      refreshOutput();
    });

    catCoatSelect.addEventListener('change', () => {
      if (catCoatSelect.value !== 'custom') {
        config.cats[selectedCatIndex].color = catCoatSelect.value;
        catCustomColor.value = catCoatSelect.value;
        renderCatsList();
        refreshOutput();
      }
    });

    catCustomColor.addEventListener('input', () => {
      config.cats[selectedCatIndex].color = catCustomColor.value;
      catCoatSelect.value = 'custom';
      renderCatsList();
      refreshOutput();
    });

    addCatBtn.addEventListener('click', () => {
      const nextNum = config.cats.length + 1;
      const preset = COAT_PRESETS[nextNum % COAT_PRESETS.length];
      config.cats.push({
        id: `cat-${Date.now()}`,
        name: `Котик #${nextNum}`,
        note: 'Ещё один повод улыбнуться',
        color: preset.color,
        face: FACE_OPTIONS[nextNum % FACE_OPTIONS.length].id,
        accessory: ACCESSORY_OPTIONS[nextNum % ACCESSORY_OPTIONS.length].id,
        reaction: 'Радостно мурчит рядом с тобой'
      });
      selectedCatIndex = config.cats.length - 1;
      renderCatsList();
      populateCatEditor();
      refreshOutput();
    });

    deleteCatBtn.addEventListener('click', () => {
      if (config.cats.length <= 1) return;
      config.cats.splice(selectedCatIndex, 1);
      selectedCatIndex = Math.max(0, selectedCatIndex - 1);
      renderCatsList();
      populateCatEditor();
      refreshOutput();
    });
  }

  function downloadGeneratedSite() {
    const html = generateSiteHtml(config);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Файл index.html скачан');
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      showToast('Не удалось скопировать автоматически');
    }
  }

  function bindTabsAndActions() {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        tabPanels.forEach((p) => {
          const match = p.dataset.panel === target;
          p.hidden = !match;
          p.classList.toggle('active', match);
        });
      });
    });

    previewDesktopBtn.addEventListener('click', () => {
      previewDesktopBtn.classList.add('active');
      previewMobileBtn.classList.remove('active');
      previewFrameWrap.classList.remove('mobile');
    });

    previewMobileBtn.addEventListener('click', () => {
      previewMobileBtn.classList.add('active');
      previewDesktopBtn.classList.remove('active');
      previewFrameWrap.classList.add('mobile');
    });

    previewRestartBtn.addEventListener('click', () => {
      refreshOutput();
    });

    previewOpenTabBtn.addEventListener('click', () => {
      const html = generateSiteHtml(config);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener');
    });

    downloadBtn.addEventListener('click', downloadGeneratedSite);
    exportDownloadBtn.addEventListener('click', downloadGeneratedSite);

    copyLinkBtn.addEventListener('click', () => copyText(buildShareUrl(), 'Ссылка скопирована'));
    exportCopyLinkBtn.addEventListener('click', () => copyText(buildShareUrl(), 'Ссылка скопирована'));
    exportCopyHtmlBtn.addEventListener('click', () => copyText(generateSiteHtml(config), 'HTML-код скопирован'));

    resetBtn.addEventListener('click', () => {
      config = clone(DEFAULT_CONFIG);
      selectedCatIndex = 0;
      renderAll();
      showToast('Настройки сброшены');
    });

    openEditorFromViewer.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.delete('c');
      window.history.replaceState({}, '', url.toString());
      viewerShell.hidden = true;
      builderShell.hidden = false;
      renderAll();
    });
  }

  function renderAll() {
    renderPalettes();
    populateTextFields();
    renderCatsList();
    populateCatEditor();
    renderActionsConfig();
    refreshOutput();
  }

  function init() {
    renderSelectOptions();
    bindTabsAndActions();
    bindTextInputs();
    bindCatEditor();

    const params = new URLSearchParams(window.location.search);
    const token = params.get('c');
    if (token) {
      const loaded = decodeConfig(token);
      if (loaded) {
        config = loaded;
        builderShell.hidden = true;
        viewerShell.hidden = false;
        viewerFrame.srcdoc = generateSiteHtml(config);
        return;
      }
    }

    renderAll();
  }

  init();
})();
