// ═══════════════════════════════════════════════
// READCRAFT — README Generator (Markdown Engine)
// ═══════════════════════════════════════════════

function generateMd() {
  const e = D.emoji;
  const g = D.github;
  const lines = [];

  // ── Banner ──
  if (D.bannerUrl) {
    lines.push(`<div align="center">`);
    lines.push(`  <img src="${D.bannerUrl}" alt="${D.name}" width="100%">`);
    lines.push(`</div>\n`);
  }

  // ── Title & tagline ──
  if (D.name) {
    lines.push(`<div align="center">`);
    lines.push(`\n# ${D.name}\n`);
    if (D.tagline) lines.push(`**${D.tagline}**\n`);

    // Badges row
    if (D.badges.length > 0) {
      const badgeImgs = D.badges.map(bid => {
        const b = BADGE_CATALOG.find(x => x.id === bid);
        if (!b) return '';
        const url = b.img
          .replace('{github}',  g || 'user/repo')
          .replace('{npm}',     D.npm || 'package')
          .replace('{license}', D.license);
        const link =
          bid === 'npm'    ? `https://www.npmjs.com/package/${D.npm}` :
          bid === 'stars'  ? `https://github.com/${g}` :
          bid === 'issues' ? `https://github.com/${g}/issues` : '#';
        return `[![${b.label}](${url})](${link})`;
      }).filter(Boolean);
      if (badgeImgs.length) lines.push(`\n${badgeImgs.join(' ')}\n`);
    }

    // Links row
    const linkItems = [];
    if (D.demoUrl) linkItems.push(`[🌐 Demo](${D.demoUrl})`);
    if (D.docs)    linkItems.push(`[📚 Docs](${D.docs})`);
    if (g)         linkItems.push(`[🐛 Issues](https://github.com/${g}/issues)`);
    if (g)         linkItems.push(`[💬 Discussions](https://github.com/${g}/discussions)`);
    if (linkItems.length) lines.push(`\n${linkItems.join(' · ')}\n`);

    lines.push(`</div>\n`);
    lines.push(`---\n`);
  }

  // ── Table of contents ──
  if (D.tableOfContents) {
    const tocItems = [];
    if (D.sections.features && D.features.length) tocItems.push(`- [${e ? '✨ ' : ''}Fonctionnalités](#-fonctionnalités)`);
    if (D.sections.install)                        tocItems.push(`- [${e ? '📦 ' : ''}Installation](#-installation)`);
    if (D.sections.usage)                          tocItems.push(`- [${e ? '🚀 ' : ''}Utilisation](#-utilisation)`);
    if (D.sections.api && D.apiDocs)               tocItems.push(`- [${e ? '📚 ' : ''}API](#-api)`);
    if (D.sections.screenshots && D.screenshotUrl) tocItems.push(`- [${e ? '🖼️ ' : ''}Captures d'écran](#-captures-décran)`);
    if (D.techStack.length)                        tocItems.push(`- [${e ? '🛠️ ' : ''}Stack Technique](#-stack-technique)`);
    if (D.sections.contributing)                   tocItems.push(`- [${e ? '🤝 ' : ''}Contribuer](#-contribuer)`);
    if (D.sections.roadmap && D.roadmapText)       tocItems.push(`- [${e ? '🗺️ ' : ''}Roadmap](#-roadmap)`);
    if (D.sections.changelog && D.changelogText)   tocItems.push(`- [${e ? '📝 ' : ''}Changelog](#-changelog)`);
    if (D.sections.faq && D.faq.length)            tocItems.push(`- [${e ? '❓ ' : ''}FAQ](#-faq)`);
    if (D.sections.license)                        tocItems.push(`- [${e ? '⚖️ ' : ''}Licence](#-licence)`);

    if (tocItems.length) {
      lines.push(`## ${e ? '📋 ' : ''}Table des matières\n`);
      lines.push(tocItems.join('\n'));
      lines.push('\n');
    }
  }

  // ── Description ──
  if (D.description) {
    lines.push(`## ${e ? '📖 ' : ''}À propos\n`);
    lines.push(`${D.description}\n`);
  }

  // ── Features ──
  if (D.sections.features && D.features.length) {
    lines.push(`## ${e ? '✨ ' : ''}Fonctionnalités\n`);
    D.features.forEach(f => lines.push(`- ${f}`));
    lines.push('');
  }

  // ── Screenshots ──
  if (D.sections.screenshots && D.screenshotUrl) {
    lines.push(`## ${e ? '🖼️ ' : ''}Captures d'écran\n`);
    lines.push(`![Screenshot](${D.screenshotUrl})\n`);
  }

  // ── Tech stack ──
  if (D.techStack.length) {
    lines.push(`## ${e ? '🛠️ ' : ''}Stack Technique\n`);
    lines.push(D.techStack.map(t =>
      `![${t}](https://img.shields.io/badge/${encodeURIComponent(t)}-informational?style=flat-square)`
    ).join(' '));
    lines.push('');
  }

  // ── Installation ──
  if (D.sections.install) {
    lines.push(`## ${e ? '📦 ' : ''}Installation\n`);
    if (D.installation) {
      lines.push('```bash');
      lines.push(D.installation);
      lines.push('```');
    } else if (D.npm) {
      lines.push('```bash');
      lines.push(`npm install ${D.npm}`);
      lines.push('```');
    } else {
      lines.push('```bash');
      lines.push('# Cloner le dépôt');
      if (g) lines.push(`git clone https://github.com/${g}.git`);
      lines.push(`cd ${D.name || 'project'}`);
      lines.push('npm install');
      lines.push('```');
    }
    lines.push('');
  }

  // ── Usage ──
  if (D.sections.usage) {
    lines.push(`## ${e ? '🚀 ' : ''}Utilisation\n`);
    if (D.usage) {
      const lang =
        D.language?.toLowerCase().includes('python') ? 'python' :
        D.language?.toLowerCase().includes('rust')   ? 'rust'   :
        D.language?.toLowerCase().includes('go')     ? 'go'     : 'javascript';
      lines.push(`\`\`\`${lang}`);
      lines.push(D.usage);
      lines.push('```');
    } else {
      lines.push(`Voir la [documentation](${D.docs || '#'}) pour des exemples détaillés.\n`);
    }
    lines.push('');
  }

  // ── API Docs ──
  if (D.sections.api && D.apiDocs) {
    lines.push(`## ${e ? '📚 ' : ''}API\n`);
    lines.push(`${D.apiDocs}\n`);
  }

  // ── Contributing ──
  if (D.sections.contributing) {
    lines.push(`## ${e ? '🤝 ' : ''}Contribuer\n`);
    if (D.contributing) {
      lines.push(`${D.contributing}\n`);
    } else {
      lines.push(`Les contributions sont les bienvenues ! Voici comment participer :\n`);
      lines.push(`1. Forkez le projet`);
      lines.push(`2. Créez votre branche (\`git checkout -b feature/AmazingFeature\`)`);
      lines.push(`3. Committez vos changements (\`git commit -m 'feat: Add AmazingFeature'\`)`);
      lines.push(`4. Pushez sur la branche (\`git push origin feature/AmazingFeature\`)`);
      lines.push(`5. Ouvrez une Pull Request\n`);
      if (g) lines.push(`Consultez notre [guide de contribution](https://github.com/${g}/blob/main/CONTRIBUTING.md) pour plus de détails.\n`);
    }
  }

  // ── Roadmap ──
  if (D.sections.roadmap && D.roadmapText) {
    lines.push(`## ${e ? '🗺️ ' : ''}Roadmap\n`);
    lines.push(`${D.roadmapText}\n`);
  }

  // ── Changelog ──
  if (D.sections.changelog && D.changelogText) {
    lines.push(`## ${e ? '📝 ' : ''}Changelog\n`);
    lines.push(`${D.changelogText}\n`);
  }

  // ── FAQ ──
  if (D.sections.faq && D.faq.filter(f => f.q).length) {
    lines.push(`## ${e ? '❓ ' : ''}FAQ\n`);
    D.faq.filter(f => f.q).forEach(f => {
      lines.push(`**${f.q}**`);
      if (f.a) lines.push(`\n${f.a}\n`);
    });
    lines.push('');
  }

  // ── Author ──
  if (D.author || D.authorGithub) {
    lines.push(`## ${e ? '👤 ' : ''}Auteur\n`);
    const authorLine = D.author || D.authorGithub;
    if (D.authorGithub) lines.push(`**${authorLine}** — [@${D.authorGithub}](https://github.com/${D.authorGithub})`);
    else                lines.push(`**${D.author}**`);
    if (D.email)   lines.push(`📧 [${D.email}](mailto:${D.email})`);
    if (D.twitter) lines.push(`🐦 [${D.twitter}](https://twitter.com/${D.twitter.replace('@', '')})`);
    if (D.website) lines.push(`🌐 [${D.website}](${D.website})`);
    lines.push('');
  }

  // ── License ──
  if (D.sections.license) {
    lines.push(`## ${e ? '⚖️ ' : ''}Licence\n`);
    lines.push(`Ce projet est sous licence **${D.license}**.`);
    if (g) lines.push(`Voir le fichier [LICENSE](https://github.com/${g}/blob/main/LICENSE) pour plus de détails.\n`);
    else   lines.push('');
  }

  // ── Footer ──
  if (D.name) {
    lines.push(`---\n`);
    const footerParts = [];
    if (D.name) footerParts.push(`Made with ❤️ by ${D.author || D.name}`);
    if (g)      footerParts.push(`[⭐ Étoiler le projet](https://github.com/${g})`);
    if (footerParts.length) lines.push(`<div align="center">${footerParts.join(' · ')}</div>`);
  }

  return lines.join('\n');
}
