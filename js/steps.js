// ═══════════════════════════════════════════════
// READCRAFT — Step Renderers (UI)
// ═══════════════════════════════════════════════

// ═══ STEPS DEFINITION ═══
const STEPS = [
  { title:'Votre Projet',      badge:'01 / Informations', sub:'Les informations essentielles pour identifier et décrire votre projet.',          render: renderStep1 },
  { title:'Contenu du README', badge:'02 / Sections',     sub:'Choisissez les sections à inclure et renseignez leur contenu.',                   render: renderStep2 },
  { title:'Visuel & Badges',   badge:'03 / Apparence',    sub:'Badges dynamiques, stack technique et options visuelles.',                        render: renderStep3 },
  { title:'Liens & Auteur',    badge:'04 / Métadonnées',  sub:"URLs du projet, réseaux sociaux et informations d'auteur.",                      render: renderStep4 },
];

// ═══ NAV HTML ═══
function navHTML(step) {
  const dots = [0,1,2,3].map(i =>
    `<div class="pdot ${i === step ? 'active' : i < step ? 'done' : ''}"></div>`
  ).join('');
  const prev = step > 0
    ? `<button class="hbtn" id="nav-prev">← Précédent</button>`
    : `<div></div>`;
  const next = step < 3
    ? `<button class="hbtn primary" id="nav-next">Suivant →</button>`
    : `<button class="hbtn primary" id="nav-export">↓ Télécharger README.md</button>`;
  return `<div class="form-nav"><div class="progress-dots">${dots}</div>${prev}${next}</div>`;
}

// ═══ STEP 1 — Projet ═══
function renderStep1(container) {
  container.innerHTML = `
    <div class="step-header">
      <div class="step-badge">${STEPS[0].badge}</div>
      <div class="step-title">${STEPS[0].title}</div>
      <div class="step-sub">${STEPS[0].sub}</div>
    </div>

    <div class="form-group">
      <label>Nom du projet <span class="req">*</span></label>
      <input class="input" id="f-name" placeholder="my-awesome-project" value="${D.name}">
    </div>

    <div class="form-group">
      <label>Accroche <span class="opt">(tagline)</span></label>
      <input class="input" id="f-tagline" placeholder="Une phrase qui résume tout ✨" value="${D.tagline}">
      <div class="hint">Court, percutant, mémorable.</div>
    </div>

    <div class="form-group">
      <label>Description complète <span class="req">*</span></label>
      <textarea class="textarea" id="f-description" placeholder="Décrivez votre projet en quelques phrases..." rows="4">${D.description}</textarea>
      <div class="hint" id="desc-counter">${D.description.length > 0 ? D.description.length + ' caractères' : 'Conseil : 2–4 phrases percutantes.'}</div>
    </div>

    <div class="form-row">
      <div class="form-group" style="margin-bottom:0">
        <label>Version</label>
        <input class="input" id="f-version" placeholder="1.0.0" value="${D.version}">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label>Statut du projet</label>
        <select class="select" id="f-status">
          ${STATUSES.map(s => `<option value="${s.v}"${D.status === s.v ? ' selected' : ''}>${s.l}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="form-row" style="margin-top:1.25rem">
      <div class="form-group" style="margin-bottom:0">
        <label>Langage principal</label>
        <input class="input" id="f-language" placeholder="TypeScript, Python..." value="${D.language}">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label>Licence</label>
        <select class="select" id="f-license">
          ${LICENSES.map(l => `<option value="${l}"${D.license === l ? ' selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>
    </div>

    ${navHTML(0)}
  `;
  bindStep1();
}

function bindStep1() {
  bindLive('f-name',        'name');
  bindLive('f-tagline',     'tagline');
  bindLive('f-version',     'version');
  bindLive('f-status',      'status');
  bindLive('f-language',    'language');
  bindLive('f-license',     'license');

  // Description + live char counter
  const descEl    = document.getElementById('f-description');
  const counterEl = document.getElementById('desc-counter');
  if (descEl && counterEl) {
    descEl.addEventListener('input', () => {
      D.description = descEl.value;
      const n = descEl.value.length;
      counterEl.textContent = n > 0 ? `${n} caractère${n > 1 ? 's' : ''}` : 'Conseil : 2–4 phrases percutantes.';
      updatePreview();
      saveDebounced();
    });
  }

  bindNav();
}

// ═══ STEP 2 — Contenu ═══
function renderStep2(container) {
  container.innerHTML = `
    <div class="step-header">
      <div class="step-badge">${STEPS[1].badge}</div>
      <div class="step-title">${STEPS[1].title}</div>
      <div class="step-sub">${STEPS[1].sub}</div>
    </div>

    <div class="form-group">
      <label>Fonctionnalités <span class="opt">(une par ligne)</span></label>
      <textarea class="textarea" id="f-features"
        placeholder="⚡ Ultra-rapide — moins de 50ms de latence&#10;🔒 Sécurisé par défaut — chiffrement AES-256&#10;🎯 Simple à utiliser — API intuitive"
        rows="5">${D.features.join('\n')}</textarea>
      <div class="hint">Commencez par un emoji pour plus d'impact.</div>
    </div>

    <div class="form-group">
      <label>Installation</label>
      <textarea class="textarea" id="f-installation"
        placeholder="npm install my-project&#10;# ou&#10;yarn add my-project"
        rows="4">${D.installation}</textarea>
      <div class="hint">Sera mis dans un bloc de code automatiquement.</div>
    </div>

    <div class="form-group">
      <label>Exemple d'utilisation</label>
      <textarea class="textarea" id="f-usage"
        placeholder="import { myLib } from 'my-project'&#10;&#10;const result = myLib.doSomething({ option: true })"
        rows="5">${D.usage}</textarea>
      <div class="hint">Bloc de code avec coloration syntaxique.</div>
    </div>

    <div class="form-group">
      <label>Sections à inclure</label>
      <div id="sections-list"></div>
    </div>

    ${navHTML(1)}
  `;
  renderSectionsList();
  bindStep2();
}

function renderSectionsList() {
  const container = document.getElementById('sections-list');
  if (!container) return;
  container.innerHTML = SECTION_DEFS.map(sec => `
    <div class="section-card" id="sc-${sec.id}">
      <div class="section-card-hdr" data-sc="${sec.id}">
        <span class="sc-drag">⠿</span>
        <span class="sc-icon">${sec.icon}</span>
        <span class="sc-title">${sec.label}</span>
        <span class="sc-chevron" id="chev-${sec.id}">›</span>
        <div class="sc-toggle ${D.sections[sec.id] ? 'on' : ''}" id="stog-${sec.id}" data-sctog="${sec.id}"></div>
      </div>
      <div class="sc-body" id="scb-${sec.id}">
        ${renderSectionBody(sec)}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('[data-sc]').forEach(hdr => {
    hdr.addEventListener('click', e => {
      if (e.target.dataset.sctog) return;
      const id = hdr.dataset.sc;
      document.getElementById(`scb-${id}`).classList.toggle('open');
      document.getElementById(`chev-${id}`).classList.toggle('open');
    });
  });

  container.querySelectorAll('[data-sctog]').forEach(tog => {
    tog.addEventListener('click', e => {
      e.stopPropagation();
      const id = tog.dataset.sctog;
      D.sections[id] = !D.sections[id];
      tog.classList.toggle('on', D.sections[id]);
      updatePreview();
      saveDebounced();
    });
  });
}

function renderSectionBody(sec) {
  if (sec.id === 'api' || sec.id === 'contributing') {
    const field = sec.id === 'api' ? 'apiDocs' : 'contributing';
    return `<textarea class="textarea" data-field="${field}" placeholder="Contenu de la section..." rows="3">${D[field] || ''}</textarea>`;
  }
  if (sec.id === 'faq') {
    return `
      <div id="faq-list">${renderFaqItems()}</div>
      <button class="hbtn" style="margin-top:8px;font-size:0.7rem;" id="add-faq">+ Ajouter une question</button>
    `;
  }
  if (sec.id === 'roadmap') {
    return `<textarea class="textarea" data-field="roadmapText" placeholder="- [x] Feature A&#10;- [ ] Feature B (v2.0)" rows="4">${D.roadmapText || ''}</textarea>`;
  }
  if (sec.id === 'changelog') {
    return `<textarea class="textarea" data-field="changelogText" placeholder="## [1.1.0] - 2025-01-15\n### Added\n- Nouvelle fonctionnalité X\n\n## [1.0.0] - 2025-01-01\n### Initial release" rows="6">${D.changelogText || ''}</textarea>`;
  }
  if (sec.id === 'screenshots') {
    return `
      <input class="input" data-field="screenshotUrl" placeholder="https://..." value="${D.screenshotUrl || ''}">
      <div class="hint">URL d'une capture d'écran (ex: via GitHub raw).</div>
    `;
  }
  return '<div style="font-size:0.72rem;color:var(--text3);font-family:var(--mono);">Section générée automatiquement.</div>';
}

function renderFaqItems() {
  return D.faq.map((item, i) => `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
      <input class="input" style="font-size:0.72rem;" placeholder="Question..."  value="${item.q || ''}" data-faqq="${i}">
      <input class="input" style="font-size:0.72rem;" placeholder="Réponse..."   value="${item.a || ''}" data-faqa="${i}">
    </div>
  `).join('');
}

function bindStep2() {
  bindLive('f-features',    null, v => { D.features = v.split('\n').filter(l => l.trim()); });
  bindLive('f-installation','installation');
  bindLive('f-usage',       'usage');

  document.querySelectorAll('[data-field]').forEach(el => {
    el.addEventListener('input', () => { D[el.dataset.field] = el.value; updatePreview(); saveDebounced(); });
  });

  const addFaq = document.getElementById('add-faq');
  if (addFaq) {
    addFaq.addEventListener('click', () => {
      D.faq.push({ q: '', a: '' });
      document.getElementById('faq-list').innerHTML = renderFaqItems();
      bindFaqInputs();
    });
  }
  bindFaqInputs();
  bindNav();
}

function bindFaqInputs() {
  document.querySelectorAll('[data-faqq]').forEach(inp => {
    inp.addEventListener('input', () => { D.faq[inp.dataset.faqq].q = inp.value; updatePreview(); saveDebounced(); });
  });
  document.querySelectorAll('[data-faqa]').forEach(inp => {
    inp.addEventListener('input', () => { D.faq[inp.dataset.faqa].a = inp.value; updatePreview(); saveDebounced(); });
  });
}

// ═══ STEP 3 — Visuel & Badges ═══
function renderStep3(container) {
  container.innerHTML = `
    <div class="step-header">
      <div class="step-badge">${STEPS[2].badge}</div>
      <div class="step-title">${STEPS[2].title}</div>
      <div class="step-sub">${STEPS[2].sub}</div>
    </div>

    <div class="form-group">
      <label>Badges</label>
      <div class="hint" style="margin-bottom:8px;">Sélectionnez les badges à afficher en haut du README.</div>
      <div class="badges-grid" id="badges-grid">
        ${BADGE_CATALOG.map(b => `
          <div class="badge-option ${D.badges.includes(b.id) ? 'selected' : ''}" data-bid="${b.id}">
            <div class="badge-dot" style="background:${b.color};"></div>
            ${b.label}
          </div>
        `).join('')}
      </div>
    </div>

    <div class="form-group">
      <label>Stack technique</label>
      <div class="hint" style="margin-bottom:8px;">Technologies utilisées dans le projet.</div>
      <div class="tech-grid" id="tech-grid">
        ${TECH_STACK.map(t => `<div class="tech-chip ${D.techStack.includes(t) ? 'selected' : ''}" data-tech="${t}">${t}</div>`).join('')}
      </div>
    </div>

    <div class="form-group">
      <label>Image bannière <span class="opt">(URL)</span></label>
      <input class="input" id="f-banner" placeholder="https://raw.githubusercontent.com/.../banner.png" value="${D.bannerUrl}">
    </div>

    <div class="form-group">
      <label>URL démo / live</label>
      <input class="input" id="f-demo" placeholder="https://my-project.vercel.app" value="${D.demoUrl}">
    </div>

    <div style="display:flex;gap:1rem;margin-bottom:1.25rem;">
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer;text-transform:none;letter-spacing:0;font-size:0.8rem;">
        <input type="checkbox" id="f-emoji" ${D.emoji ? 'checked' : ''} style="accent-color:var(--green);">
        Emojis dans les titres de sections
      </label>
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer;text-transform:none;letter-spacing:0;font-size:0.8rem;">
        <input type="checkbox" id="f-toc" ${D.tableOfContents ? 'checked' : ''} style="accent-color:var(--green);">
        Table des matières
      </label>
    </div>

    ${navHTML(2)}
  `;

  document.querySelectorAll('[data-bid]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.bid;
      D.badges.includes(id) ? D.badges.splice(D.badges.indexOf(id), 1) : D.badges.push(id);
      el.classList.toggle('selected', D.badges.includes(id));
      updatePreview(); saveDebounced();
    });
  });

  document.querySelectorAll('[data-tech]').forEach(el => {
    el.addEventListener('click', () => {
      const t = el.dataset.tech;
      D.techStack.includes(t) ? D.techStack.splice(D.techStack.indexOf(t), 1) : D.techStack.push(t);
      el.classList.toggle('selected', D.techStack.includes(t));
      updatePreview(); saveDebounced();
    });
  });

  bindLive('f-banner', 'bannerUrl');
  bindLive('f-demo',   'demoUrl');

  const emojiCb = document.getElementById('f-emoji');
  const tocCb   = document.getElementById('f-toc');
  if (emojiCb) emojiCb.addEventListener('change', () => { D.emoji = emojiCb.checked; updatePreview(); saveDebounced(); });
  if (tocCb)   tocCb.addEventListener('change',   () => { D.tableOfContents = tocCb.checked; updatePreview(); saveDebounced(); });
  bindNav();
}

// ═══ STEP 4 — Liens & Auteur ═══
function renderStep4(container) {
  container.innerHTML = `
    <div class="step-header">
      <div class="step-badge">${STEPS[3].badge}</div>
      <div class="step-title">${STEPS[3].title}</div>
      <div class="step-sub">${STEPS[3].sub}</div>
    </div>

    <div class="form-group">
      <label>Repo GitHub <span class="opt">(user/repo)</span></label>
      <input class="input" id="f-github" placeholder="username/my-project" value="${D.github}">
      <div class="hint">Format : utilisateur/dépôt — utilisé pour les badges et liens.</div>
    </div>

    <div class="form-row">
      <div class="form-group" style="margin-bottom:0">
        <label>Package npm</label>
        <input class="input" id="f-npm" placeholder="my-project" value="${D.npm}">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label>Site web / Docs</label>
        <input class="input" id="f-docs" placeholder="https://docs.myproject.dev" value="${D.docs}">
      </div>
    </div>

    <div class="form-row" style="margin-top:1.25rem">
      <div class="form-group" style="margin-bottom:0">
        <label>Auteur</label>
        <input class="input" id="f-author" placeholder="John Doe" value="${D.author}">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label>GitHub auteur</label>
        <input class="input" id="f-authorGithub" placeholder="johndoe" value="${D.authorGithub}">
      </div>
    </div>

    <div class="form-row" style="margin-top:1.25rem">
      <div class="form-group" style="margin-bottom:0">
        <label>Email</label>
        <input class="input" id="f-email" placeholder="hello@example.com" value="${D.email}">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label>Twitter / X</label>
        <input class="input" id="f-twitter" placeholder="@username" value="${D.twitter}">
      </div>
    </div>

    <div class="form-group" style="margin-top:1.25rem">
      <label>Website projet</label>
      <input class="input" id="f-website" placeholder="https://myproject.dev" value="${D.website}">
    </div>

    <div class="export-panel">
      <div class="export-panel-title">// PRÊT À EXPORTER</div>
      <div class="export-panel-hint">
        Votre README est généré en temps réel dans le panneau de droite.
        Cliquez sur <strong style="color:var(--text2);">README.md</strong> pour télécharger,
        ou <strong style="color:var(--text2);">Copier MD</strong> pour coller directement dans votre dépôt.
      </div>
    </div>

    ${navHTML(3)}
  `;

  bindLive('f-github',      'github');
  bindLive('f-npm',         'npm');
  bindLive('f-docs',        'docs');
  bindLive('f-author',      'author');
  bindLive('f-authorGithub','authorGithub');
  bindLive('f-email',       'email');
  bindLive('f-twitter',     'twitter');
  bindLive('f-website',     'website');
  bindNav();
}
