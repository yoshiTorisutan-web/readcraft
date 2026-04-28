// ═══════════════════════════════════════════════
// READCRAFT — State & Data Constants
// ═══════════════════════════════════════════════
'use strict';

// ═══ APP STATE ═══
const D = {
  // Step 1 — Projet
  name:        '',
  tagline:     '',
  description: '',
  version:     '',
  status:      'active',
  language:    '',
  license:     'MIT',

  // Step 2 — Contenu
  features:     [],
  installation: '',
  usage:        '',
  apiDocs:      '',
  sections: {
    features:     true,
    install:      true,
    usage:        true,
    api:          false,
    contributing: true,
    license:      true,
    changelog:    false,
    faq:          false,
    roadmap:      false,
    screenshots:  false,
  },
  contributing: '',
  faq:          [],
  roadmap:      [],
  roadmapText:  '',
  screenshotUrl:'',
  changelogText:'',

  // Step 3 — Visuel
  badges:          [],
  techStack:       [],
  emoji:           true,
  bannerUrl:       '',
  demoUrl:         '',
  tableOfContents: true,

  // Step 4 — Liens & Auteur
  github:      '',
  npm:         '',
  docs:        '',
  website:     '',
  twitter:     '',
  author:      '',
  authorGithub:'',
  email:       '',
};

let currentStep = 0;
let previewTab  = 'preview';

// ═══ PERSISTENCE ═══
const STORAGE_KEY = 'readcraft_v1';

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(D));
  } catch (e) { /* quota dépassé ou mode privé */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    // Merge deep — préserve les clés nouvelles du schéma par défaut
    Object.keys(saved).forEach(k => {
      if (k === 'sections' && typeof saved[k] === 'object') {
        Object.assign(D.sections, saved[k]);
      } else if (k in D) {
        D[k] = saved[k];
      }
    });
  } catch (e) { /* JSON corrompu, on ignore */ }
}

function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

// ═══ BADGE CATALOG ═══
const BADGE_CATALOG = [
  { id:'npm',       label:'npm version',   color:'#cb3837', img:'https://img.shields.io/npm/v/{npm}?style=flat-square&color=cb3837' },
  { id:'license',   label:'License',       color:'#22d3a0', img:'https://img.shields.io/badge/license-{license}-22d3a0?style=flat-square' },
  { id:'stars',     label:'GitHub Stars',  color:'#f5c842', img:'https://img.shields.io/github/stars/{github}?style=flat-square&color=f5c842' },
  { id:'issues',    label:'Issues',        color:'#ff5f6d', img:'https://img.shields.io/github/issues/{github}?style=flat-square&color=ff5f6d' },
  { id:'prs',       label:'Pull Requests', color:'#5bc8f5', img:'https://img.shields.io/github/issues-pr/{github}?style=flat-square&color=5bc8f5' },
  { id:'build',     label:'Build Status',  color:'#3ddc84', img:'https://img.shields.io/github/actions/workflow/status/{github}/ci.yml?style=flat-square&color=3ddc84' },
  { id:'coverage',  label:'Coverage',      color:'#b06ef5', img:'https://img.shields.io/codecov/c/github/{github}?style=flat-square&color=b06ef5' },
  { id:'size',      label:'Bundle Size',   color:'#f5a742', img:'https://img.shields.io/bundlephobia/minzip/{npm}?style=flat-square&color=f5a742' },
  { id:'downloads', label:'npm Downloads', color:'#5aef9a', img:'https://img.shields.io/npm/dm/{npm}?style=flat-square&color=5aef9a' },
  { id:'version',   label:'Node Version',  color:'#68a063', img:'https://img.shields.io/node/v/{npm}?style=flat-square&color=68a063' },
];

const TECH_STACK = [
  'JavaScript','TypeScript','Python','Rust','Go','Java','C++','C#','Ruby','PHP',
  'React','Vue','Angular','Svelte','Next.js','Nuxt','Astro','Remix',
  'Node.js','Express','FastAPI','Django','Laravel','Spring',
  'PostgreSQL','MongoDB','MySQL','Redis','SQLite','Supabase',
  'Docker','Kubernetes','AWS','GCP','Azure','Vercel','Netlify',
  'GraphQL','REST','WebSockets','gRPC',
  'Tailwind','SASS','CSS Modules','Styled Components',
  'Jest','Vitest','Playwright','Cypress',
  'Webpack','Vite','Turbo','pnpm',
];

const LICENSES = [
  'MIT','Apache 2.0','GPL-3.0','BSD-3-Clause','ISC','MPL-2.0','LGPL-3.0','Unlicense','CC0-1.0'
];

const STATUSES = [
  { v:'active',     l:'Actif 🟢'       },
  { v:'beta',       l:'Beta 🟡'        },
  { v:'alpha',      l:'Alpha 🔴'       },
  { v:'stable',     l:'Stable ✅'      },
  { v:'maintained', l:'Maintenu 🔧'    },
  { v:'deprecated', l:'Déprécié ⚠️'   },
  { v:'wip',        l:'En cours 🚧'    },
];

const SECTION_DEFS = [
  { id:'features',     icon:'✨', label:"Fonctionnalités",   field:'featuresContent' },
  { id:'install',      icon:'📦', label:'Installation',      field:'installation'    },
  { id:'usage',        icon:'🚀', label:'Utilisation',       field:'usage'           },
  { id:'api',          icon:'📚', label:'API / Docs',        field:'apiDocs'         },
  { id:'screenshots',  icon:'🖼️', label:"Captures d'écran",  field:null              },
  { id:'contributing', icon:'🤝', label:'Contribuer',        field:'contributing'    },
  { id:'changelog',    icon:'📝', label:'Changelog',         field:null              },
  { id:'roadmap',      icon:'🗺️', label:'Roadmap',           field:null              },
  { id:'faq',          icon:'❓', label:'FAQ',               field:null              },
  { id:'license',      icon:'⚖️', label:'Licence',           field:null              },
];
