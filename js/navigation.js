// ═══════════════════════════════════════════════
// READCRAFT — Navigation & Helpers
// ═══════════════════════════════════════════════

// ═══ BIND HELPERS ═══
let _saveTimer;
let _saveIndicatorTimer;

function flashSaveIndicator() {
  const el = document.getElementById('save-indicator');
  if (!el) return;
  el.classList.add('visible');
  clearTimeout(_saveIndicatorTimer);
  _saveIndicatorTimer = setTimeout(() => el.classList.remove('visible'), 1600);
}

function saveDebounced() {
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => { saveState(); flashSaveIndicator(); }, 600);
}

function bindLive(id, field, customFn) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    if (customFn) customFn(el.value);
    else if (field) D[field] = el.value;
    updatePreview();
    saveDebounced();
  });
}

function bindNav() {
  const prev = document.getElementById('nav-prev');
  const next = document.getElementById('nav-next');
  const exp  = document.getElementById('nav-export');
  if (prev) prev.addEventListener('click', () => goStep(currentStep - 1));
  if (next) next.addEventListener('click', () => goStep(currentStep + 1));
  if (exp)  exp.addEventListener('click',  downloadMd);
}

// ═══ STEP NAVIGATION ═══
function goStep(n) {
  if (n < 0 || n > 3) return;

  // Validation légère à la sortie de l'étape 1
  if (currentStep === 0 && n > 0 && !D.name.trim()) {
    toast('⚠️ Le nom du projet est requis', 'error');
    document.getElementById('f-name')?.focus();
    return;
  }

  currentStep = n;
  renderCurrentStep();
  updateStepHeader();
  updatePreview();
  // Scroll en haut du formulaire
  document.querySelector('.form-panel')?.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentStep() {
  const container = document.getElementById('formInner');
  container.innerHTML = '';
  STEPS[currentStep].render(container);
  // Animate
  const first = container.firstElementChild;
  if (first) first.classList.add('step-panel');
}

function updateStepHeader() {
  document.querySelectorAll('.hstep').forEach((el, i) => {
    el.classList.remove('active', 'done');
    if (i === currentStep) el.classList.add('active');
    else if (i < currentStep) el.classList.add('done');
  });
}

// ═══ TOAST ═══
let _toastTimer;
function toast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = `toast on ${type}`;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('on'), 2800);
}

// ═══ EXPORT ═══
function downloadMd() {
  const md = generateMd();
  if (!md.trim()) { toast('Remplissez au moins le nom du projet', 'error'); return; }
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `README_${(D.name || 'project').replace(/\s+/g, '-').toLowerCase()}.md`;
  a.click();
  URL.revokeObjectURL(url);
  const lines = md.split('\n').length;
  toast(`✓ README.md téléchargé — ${lines} lignes`, 'success');
}

// ═══ STATS ═══
function getMdStats(md) {
  if (!md.trim()) return { lines: 0, words: 0, chars: 0 };
  const lines = md.split('\n').length;
  const words = md.split(/\s+/).filter(Boolean).length;
  const chars = md.length;
  return { lines, words, chars };
}

function updateStats() {
  const el = document.getElementById('md-stats');
  if (!el) return;
  const { lines, words, chars } = getMdStats(generateMd());
  el.textContent = lines ? `${lines} lignes · ${words} mots · ${chars} car.` : '';
}
