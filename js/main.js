// ═══════════════════════════════════════════════
// READCRAFT — App Init & Event Bindings
// ═══════════════════════════════════════════════

// ═══ HEADER BUTTON BINDINGS ═══
document.getElementById('btnDownload').addEventListener('click', downloadMd);

document.getElementById('btnCopyMd').addEventListener('click', () => {
  const md = generateMd();
  if (!md.trim()) { toast('Rien à copier', 'error'); return; }
  navigator.clipboard.writeText(md)
    .then(() => toast('✓ Copié dans le presse-papiers', 'success'))
    .catch(() => {
      // Fallback pour les contextes sans clipboard API
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast('✓ Copié dans le presse-papiers', 'success');
    });
});

document.getElementById('btnReset').addEventListener('click', () => {
  openModal(
    '🗑️ Réinitialiser',
    'Toutes vos données seront effacées. Cette action est irréversible.',
    () => resetState()
  );
});

// Header step clicks
document.querySelectorAll('.hstep[data-step]').forEach(el => {
  el.addEventListener('click', () => goStep(parseInt(el.dataset.step)));
});

// ═══ MODAL ═══
function openModal(title, message, onConfirm) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent   = title;
  document.getElementById('modal-message').textContent = message;
  overlay.classList.add('open');

  const confirmBtn = document.getElementById('modal-confirm');
  const cancelBtn  = document.getElementById('modal-cancel');

  // Clone pour supprimer les anciens listeners
  const newConfirm = confirmBtn.cloneNode(true);
  const newCancel  = cancelBtn.cloneNode(true);
  confirmBtn.replaceWith(newConfirm);
  cancelBtn.replaceWith(newCancel);

  newConfirm.addEventListener('click', () => { closeModal(); onConfirm(); });
  newCancel.addEventListener('click',  closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); }, { once: true });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// Keyboard close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ═══ MOBILE PREVIEW TOGGLE ═══
const mobileBtn     = document.getElementById('btnMobilePreview');
const previewPanel  = document.querySelector('.preview-panel');
mobileBtn?.addEventListener('click', () => {
  const isOpen = previewPanel.classList.toggle('mobile-open');
  mobileBtn.innerHTML = isOpen
    ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> Fermer`
    : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Aperçu`;
});

// ═══ KEYBOARD SHORTCUTS ═══
document.addEventListener('keydown', e => {
  const ctrl = e.ctrlKey || e.metaKey;
  if (!ctrl) return;
  if (e.key === 's') { e.preventDefault(); downloadMd(); }
  if (e.key === 'ArrowRight') { e.preventDefault(); goStep(currentStep + 1); }
  if (e.key === 'ArrowLeft')  { e.preventDefault(); goStep(currentStep - 1); }
});

// ═══ INIT ═══
loadState();          // ← restaure depuis localStorage si dispo
renderCurrentStep();
updatePreview();

// Indicateur de sauvegarde auto si données présentes
if (D.name) toast(`✓ Projet "${D.name}" restauré`, 'success');
