// ═══════════════════════════════════════════════
// READCRAFT — Preview Renderer
// ═══════════════════════════════════════════════

// ═══ PREVIEW UPDATE ═══
function updatePreview() {
  const md = generateMd();

  if (!md.trim()) {
    document.getElementById('emptyPreview').style.display  = 'flex';
    document.getElementById('mdPreviewWrap').style.display = 'none';
    document.getElementById('rawPreviewWrap').style.display= 'none';
    updateStats();
    return;
  }

  document.getElementById('emptyPreview').style.display = 'none';

  const rawWrap = document.getElementById('rawPreviewWrap');
  const mdWrap  = document.getElementById('mdPreviewWrap');

  rawWrap.innerHTML = `<pre class="raw-source">${escapeHtml(md)}</pre>`;
  mdWrap.innerHTML  = `<div class="md-preview">${parseMd(md)}</div>`;

  if (previewTab === 'preview') {
    mdWrap.style.display  = 'block';
    rawWrap.style.display = 'none';
  } else {
    rawWrap.style.display = 'block';
    mdWrap.style.display  = 'none';
  }
  updateStats();
}

// ═══ MARKDOWN → HTML PARSER ═══
function parseMd(md) {
  let html = md;

  // Code blocks (must come first)
  html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) =>
    `<pre><code class="lang-${lang}">${escapeHtml(code.trim())}</code></pre>`
  );

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Headings
  html = html.replace(/^# (.+)$/gm,   '<h1>$1</h1>');
  html = html.replace(/^## (.+)$/gm,  '<h2>$1</h2>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');

  // Bold & Italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g,     '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g,         '<em>$1</em>');
  html = html.replace(/~~(.+?)~~/g,         '<del>$1</del>');

  // Horizontal rule
  html = html.replace(/^---$/gm, '<hr>');

  // Tables (GFM)
  html = html.replace(/(^\|.+\|\n\|[-| :]+\|\n(?:\|.+\|\n?)+)/gm, match => {
    const rows = match.trim().split('\n');
    const headers = rows[0].split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
    const aligns  = rows[1].split('|').filter(c => c.trim()).map(c => {
      if (c.trim().startsWith(':') && c.trim().endsWith(':')) return 'center';
      if (c.trim().endsWith(':'))   return 'right';
      return 'left';
    });
    const bodyRows = rows.slice(2).map(row => {
      const cells = row.split('|').filter(c => c.trim() !== undefined).slice(1, -1);
      return '<tr>' + cells.map((c, i) => `<td style="text-align:${aligns[i]||'left'}">${c.trim()}</td>`).join('') + '</tr>';
    }).join('');
    return `<table><thead><tr>${headers}</tr></thead><tbody>${bodyRows}</tbody></table>`;
  });

  // Shield.io badge images
  html = html.replace(/!\[([^\]]*)\]\((https?:\/\/img\.shields\.io[^\)]+)\)/g,
    (_, alt, src) => `<img src="${src}" alt="${alt}" class="badge-img" onerror="this.style.display='none'">`
  );

  // Regular images
  html = html.replace(/!\[([^\]]*)\]\(([^\)]+)\)/g,
    (_, alt, src) => `<img src="${src}" alt="${alt}" style="max-width:100%;" onerror="this.style.display='none'">`
  );

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Task lists (GFM) — must come before unordered lists
  html = html.replace(/^- \[x\] (.+)$/gm, '<li class="task-item task-done"><span class="task-cb">✅</span> $1</li>');
  html = html.replace(/^- \[ \] (.+)$/gm, '<li class="task-item"><span class="task-cb">⬜</span> $1</li>');

  // Wrap consecutive task list items
  html = html.replace(/(<li class="task-item[^"]*">.*<\/li>\n?)+/g, match =>
    `<ul class="task-list">${match}</ul>`
  );

  // Unordered lists
  html = html.replace(/(^- .+$\n?)+/gm, match => {
    const items = match.trim().split('\n').map(l => `<li>${l.replace(/^- /, '')}</li>`).join('');
    return `<ul>${items}</ul>`;
  });

  // Ordered lists
  html = html.replace(/(^\d+\. .+$\n?)+/gm, match => {
    const items = match.trim().split('\n').map(l => `<li>${l.replace(/^\d+\. /, '')}</li>`).join('');
    return `<ol>${items}</ol>`;
  });

  // Blockquote
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

  // Paragraphs
  const blocks = html.split(/\n{2,}/);
  html = blocks.map(block => {
    block = block.trim();
    if (!block) return '';
    if (block.startsWith('<')) return block;
    return `<p>${block.replace(/\n/g, '<br>')}</p>`;
  }).join('\n');

  return html;
}

// ═══ UTILITY ═══
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ═══ PREVIEW TABS ═══
document.querySelectorAll('.ptab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    previewTab = tab.dataset.tab;
    updatePreview();
  });
});
