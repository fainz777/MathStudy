'use strict';

const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');
const markdownContainer = require('markdown-it-container');
const texmath = require('markdown-it-texmath');
const katex = require('katex');

const { parts, chapters } = require('./src/meta');
const { figures } = require('./src/graphs');

const root = __dirname;
const srcDir = path.join(root, 'src');
const outputFile = path.join(root, 'spravochnik-matematika-7-11.html');

const mathErrors = [];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripTags(html) {
  return String(html)
    .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function plural(number, one, few, many) {
  const mod10 = number % 10;
  const mod100 = number % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

// ---------- Markdown и математика ----------
const mathEngine = {
  renderToString(tex, options = {}) {
    const displayMode = Boolean(options.displayMode);
    try {
      return katex.renderToString(tex, {
        displayMode,
        output: 'mathml',
        throwOnError: true,
        strict: 'ignore',
        trust: false
      });
    } catch (error) {
      mathErrors.push({ tex, message: error.message });
      return katex.renderToString(tex, {
        displayMode,
        output: 'mathml',
        throwOnError: false,
        strict: 'ignore'
      });
    }
  }
};

const md = new MarkdownIt({
  html: true,
  linkify: false,
  typographer: false,
  breaks: false
});

md.use(texmath, {
  engine: mathEngine,
  delimiters: 'dollars'
});

const calloutTypes = {
  def: { label: 'Определение', icon: '≡', cls: 'definition' },
  theorem: { label: 'Теорема', icon: '∴', cls: 'theorem' },
  formula: { label: 'Формулы', icon: '∑', cls: 'formula' },
  example: { label: 'Пример', icon: '?', cls: 'example' },
  note: { label: 'Замечание', icon: '…', cls: 'note' },
  important: { label: 'Важно', icon: '!', cls: 'important' },
  objectives: { label: 'Цели изучения', icon: '◎', cls: 'objectives' },
  summary: { label: 'Шпаргалка', icon: '★', cls: 'summary' },
  proof: { label: 'Доказательство', icon: '∎', cls: 'proof' },
  tip: { label: 'Совет', icon: '✎', cls: 'tip' },
  history: { label: 'Историческая врезка', icon: '⌛', cls: 'history' }
};

Object.entries(calloutTypes).forEach(([name, meta]) => {
  md.use(markdownContainer, name, {
    render(tokens, idx) {
      if (tokens[idx].nesting !== 1) {
        return '</div>\n</aside>\n';
      }
      const info = tokens[idx].info.trim();
      let titleText = '';
      if (info === name) {
        titleText = '';
      } else if (info.startsWith(`${name} `)) {
        titleText = info.slice(name.length).trim();
      } else {
        titleText = info;
      }
      const title = titleText
        ? `<span class="callout-title">${escapeHtml(titleText)}</span>`
        : '';
      return `<aside class="callout ${meta.cls}">
<div class="callout-head"><span class="callout-icon" aria-hidden="true">${meta.icon}</span><span class="callout-label">${meta.label}</span>${title}</div>
<div class="callout-body">
`;
    }
  });
});

function wrapTables(html) {
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

function renderMarkdown(markdown) {
  return wrapTables(md.render(markdown));
}

// ---------- Задачи ----------
function loadTasks(chapterId) {
  const taskFile = path.join(srcDir, 'tasks', `${chapterId}.js`);
  if (!fs.existsSync(taskFile)) return [];
  const loaded = require(taskFile);
  return Array.isArray(loaded) ? loaded : [];
}

const levelLabels = {
  basic: 'Базовый',
  advanced: 'Повышенный',
  high: 'Высокий'
};

function renderTasks(chapter, tasks) {
  if (!tasks.length) {
    return `<div class="tasks-empty">Задачи к этому разделу будут добавлены позже.</div>`;
  }

  const recommendedCount = tasks.filter((task) => task.recommended).length;

  const cards = tasks
    .map((task, index) => {
      const taskKey = `${chapter.id}.${index + 1}`;
      const taskNumber = `${chapter.num}.${index + 1}`;
      const level = task.level in levelLabels ? task.level : 'basic';
      const recommended = Boolean(task.recommended);
      const answer = task.answer
        ? `<details class="task-answer">
<summary>Ответ</summary>
<div class="details-body">${renderMarkdown(task.answer)}</div>
</details>`
        : '';
      const solution = task.solution
        ? `<details class="task-solution">
<summary>Решение</summary>
<div class="details-body">${renderMarkdown(task.solution)}</div>
</details>`
        : '';

      return `<article class="task-card" id="task-${chapter.id}-${index + 1}" data-task-key="${taskKey}" data-level="${level}" data-recommended="${recommended}">
<header class="task-head">
<span class="task-num">Задача ${taskNumber}</span>
<span class="badge badge-${level}">${levelLabels[level]}</span>
${recommended ? '<span class="badge badge-rec">★ Рекомендуемая</span>' : ''}
<label class="task-done"><input type="checkbox" data-task-key="${taskKey}"> <span>Решено</span></label>
</header>
<div class="task-body">${renderMarkdown(task.problem)}</div>
${answer}
${solution}
</article>`;
    })
    .join('\n');

  return `<div class="tasks-block" data-chapter="${chapter.id}">
<div class="task-toolbar" role="group" aria-label="Инструменты работы с задачами раздела">
  <div class="task-filters" role="group" aria-label="Фильтр задач по уровню">
    <button type="button" class="filter-btn is-active" data-filter="all" aria-pressed="true">Все</button>
    <button type="button" class="filter-btn" data-filter="basic" aria-pressed="false">Базовый</button>
    <button type="button" class="filter-btn" data-filter="advanced" aria-pressed="false">Повышенный</button>
    <button type="button" class="filter-btn" data-filter="high" aria-pressed="false">Высокий</button>
    <button type="button" class="filter-btn" data-filter="recommended" aria-pressed="false">★ Рекомендуемые</button>
  </div>
  <div class="task-toolbar-actions">
    <span class="task-progress">Решено <strong class="task-progress-count">0</strong> из <span class="task-total">${tasks.length}</span></span>
    <button type="button" class="btn-quiet task-toggle-all">Показать ответы</button>
  </div>
</div>
<div class="task-list">
${cards}
</div>
<div class="tasks-empty" hidden>В этой группе задач пока нет. Выберите другой фильтр.</div>
</div>`;
}

const practiceGroupDefs = [
  {
    key: 'research',
    label: 'Исследование',
    title: 'Задачи на исследование',
    placeholder: '<!--PRACTICE:research-->',
    badge: 'badge-research'
  },
  {
    key: 'proof',
    label: 'Доказательство',
    title: 'Задачи на доказательство',
    placeholder: '<!--PRACTICE:proof-->',
    badge: 'badge-proof'
  },
  {
    key: 'high',
    label: 'Повышенная сложность',
    title: 'Задачи повышенной сложности',
    placeholder: '<!--PRACTICE:high-->',
    badge: 'badge-high'
  }
];

function renderPracticeBlock(chapter, group, tasks, startIndex) {
  const cards = tasks
    .map((task, index) => {
      const number = startIndex + index + 1;
      const taskKey = `${chapter.id}.${group.key}.${index + 1}`;
      const answer = task.answer
        ? `<details class="task-answer">
<summary>Ответ</summary>
<div class="details-body">${renderMarkdown(task.answer)}</div>
</details>`
        : '';
      const solution = task.solution
        ? `<details class="task-solution">
<summary>Решение</summary>
<div class="details-body">${renderMarkdown(task.solution)}</div>
</details>`
        : '';

      return `<article class="task-card" id="task-${chapter.id}-${number}" data-task-key="${taskKey}" data-level="${group.key}" data-recommended="false">
<header class="task-head">
<span class="task-num">Задача ${chapter.num}.${number}</span>
<span class="badge ${group.badge}">${group.label}</span>
<label class="task-done"><input type="checkbox" data-task-key="${taskKey}"> <span>Решено</span></label>
</header>
<div class="task-body">${renderMarkdown(task.problem)}</div>
${answer}
${solution}
</article>`;
    })
    .join('\n');

  return `<div class="tasks-block practice-block" data-chapter="${chapter.id}" data-kind="${group.key}">
<div class="task-toolbar" role="group" aria-label="${group.title}">
  <div class="task-kind-label">${group.title}</div>
  <div class="task-toolbar-actions">
    <span class="task-progress">Решено <strong class="task-progress-count">0</strong> из <span class="task-total">${tasks.length}</span></span>
    <button type="button" class="btn-quiet task-toggle-all">Показать ответы</button>
  </div>
</div>
<div class="task-list">
${cards}
</div>
<div class="tasks-empty" hidden>В этой группе задач пока нет.</div>
</div>`;
}

function renderPracticeGroups(html, chapter, tasks) {
  let startIndex = 0;
  for (const group of practiceGroupDefs) {
    const groupTasks = tasks.filter((task) => task.kind === group.key);
    if (!html.includes(group.placeholder)) {
      throw new Error(`Не найден плейсхолдер ${group.placeholder}`);
    }
    const block = renderPracticeBlock(chapter, group, groupTasks, startIndex);
    html = html.replace(group.placeholder, () => block);
    startIndex += groupTasks.length;
  }
  return html;
}

// ---------- Обработка HTML главы ----------
function processHeadings(html, chapter, headingStore) {
  let index = 0;

  const processed = html.replace(/<h3>([\s\S]*?)<\/h3>/g, (match, inner) => {
    index += 1;
    const id = `${chapter.id}-s${index}`;
    const title = stripTags(inner);
    const isSummary = /коротко о главном/i.test(title);
    const isTasks = /задачи для отработки/i.test(title);
    headingStore.push({ id, title, isSummary, isTasks });
    return `<h3 id="${id}">${inner}<a class="heading-anchor" href="#${id}" aria-label="Ссылка на раздел: ${escapeHtml(title)}">#</a></h3>`;
  });

  return processed;
}

function replaceFigures(html) {
  return html.replace(/<!--FIG:([a-z0-9-]+)-->/g, (match, key) => {
    if (!figures[key]) {
      throw new Error(`Не найдена иллюстрация «${key}»`);
    }
    return figures[key];
  });
}

function loadExpansion(chapterId) {
  const expansionFile = path.join(srcDir, 'expand', `${chapterId}.md`);
  if (!fs.existsSync(expansionFile)) return { content: '', summaryExtra: '' };
  let content = fs.readFileSync(expansionFile, 'utf8');
  let summaryExtra = '';
  const summaryMatch = content.match(/<!--SUMMARY-EXTRA-->([\s\S]*?)<!--\/SUMMARY-EXTRA-->/);
  if (summaryMatch) {
    summaryExtra = summaryMatch[1].trim();
    content = content.replace(summaryMatch[0], '').trim();
  }
  return { content, summaryExtra };
}

function injectSummaryExtra(source, extra) {
  if (!extra) return source;
  const start = source.indexOf('::: summary');
  if (start === -1) return source;
  const close = source.indexOf('\n:::', start);
  if (close === -1) return source;
  return `${source.slice(0, close)}\n${extra}${source.slice(close)}`;
}

function renderChapter(chapter, chapterIndex, allChapterInfo) {
  const sourceFile = path.join(srcDir, `${chapter.id}.md`);
  if (!fs.existsSync(sourceFile)) {
    throw new Error(`Не найден файл главы: ${sourceFile}`);
  }
  let source = fs.readFileSync(sourceFile, 'utf8');
  const expansion = loadExpansion(chapter.id);
  if (expansion.content) {
    const summaryMarker = '### Коротко о главном';
    if (source.includes(summaryMarker)) {
      source = source.replace(summaryMarker, () => `${expansion.content}\n\n${summaryMarker}`);
    } else {
      source = `${source}\n\n${expansion.content}`;
    }
  }
  source = injectSummaryExtra(source, expansion.summaryExtra);
  const tasks = loadTasks(chapter.id);
  const headings = [];

  let html = md.render(source);
  html = wrapTables(html);
  html = replaceFigures(html);

  if (chapter.id === 'practice') {
    html = renderPracticeGroups(html, chapter, tasks);
  } else {
    const taskPlaceholder = `<!--TASKS:${chapter.id}-->`;
    if (html.includes(taskPlaceholder)) {
      html = html.replace(taskPlaceholder, () => renderTasks(chapter, tasks));
    } else if (tasks.length) {
      throw new Error(`В главе «${chapter.id}» есть задачи, но нет плейсхолдера ${taskPlaceholder}`);
    }
  }

  html = processHeadings(html, chapter, headings);

  const topicHeadings = headings.filter((heading) => !heading.isSummary && !heading.isTasks);
  const part = parts.find((item) => item.id === chapter.part);
  const previous = chapters[chapterIndex - 1];
  const next = chapters[chapterIndex + 1];

  const info = {
    ...chapter,
    topicCount: topicHeadings.length,
    taskCount: tasks.length,
    headings
  };
  allChapterInfo.push(info);

  const footerLinks = [];
  if (previous) {
    footerLinks.push(`<a href="#ch-${previous.id}" class="prev-chapter">← ${escapeHtml(previous.navTitle)}</a>`);
  }
  footerLinks.push('<a href="#contents">К содержанию</a>');
  if (next) {
    footerLinks.push(`<a href="#ch-${next.id}" class="next-chapter">${escapeHtml(next.navTitle)} →</a>`);
  }

  const recommendedCount = tasks.filter((task) => task.recommended).length;
  const extraMeta = recommendedCount
    ? `<span class="meta-chip"><span aria-hidden="true">★</span> <strong>${recommendedCount}</strong> ${plural(recommendedCount, 'рекомендованная', 'рекомендованные', 'рекомендованных')}</span>`
    : '';
  const taskMeta = info.taskCount
    ? `<span class="meta-chip"><strong>${info.taskCount}</strong> ${plural(info.taskCount, 'задача', 'задачи', 'задач')}</span>`
    : '';
  const levelMeta = info.taskCount
    ? (chapter.id === 'practice'
      ? '<span class="meta-chip">3 вида заданий</span>'
      : '<span class="meta-chip">3 уровня сложности</span>')
    : '';

  return `<section class="chapter" id="ch-${chapter.id}" data-chapter="${chapter.id}" aria-labelledby="heading-${chapter.id}">
<header class="chapter-head">
  <p class="chapter-kicker">Раздел ${String(chapter.num).padStart(2, '0')} · Часть ${part.roman}</p>
  <div class="chapter-title-row">
    <span class="chapter-symbol" aria-hidden="true">${escapeHtml(chapter.symbol)}</span>
    <div>
      <h2 id="heading-${chapter.id}">${chapter.num}. ${escapeHtml(chapter.title)}</h2>
      <p class="chapter-subtitle">${escapeHtml(chapter.subtitle)}</p>
    </div>
  </div>
  <div class="chapter-meta">
    <span class="meta-chip"><strong>${info.topicCount}</strong> ${plural(info.topicCount, 'тема', 'темы', 'тем')}</span>
    ${taskMeta}
    ${levelMeta}
    ${extraMeta}
  </div>
</header>
<div class="chapter-body">
${html}
</div>
<nav class="chapter-footer" aria-label="Переход между разделами">
${footerLinks.join('\n')}
</nav>
</section>`;
}

// ---------- Навигация и обложка ----------
function chapterTopicCount(chapterInfo) {
  return chapterInfo.topicCount;
}

function heroVisual() {
  return `<svg viewBox="0 0 620 480" role="img" aria-label="Декоративная математическая композиция: графики, окружность и вектор" xmlns="http://www.w3.org/2000/svg">
  <g class="hv-grid">
    <line x1="40" y1="70" x2="600" y2="70"/>
    <line x1="40" y1="130" x2="600" y2="130"/>
    <line x1="40" y1="190" x2="600" y2="190"/>
    <line x1="40" y1="250" x2="600" y2="250"/>
    <line x1="40" y1="310" x2="600" y2="310"/>
    <line x1="40" y1="370" x2="600" y2="370"/>
    <line x1="100" y1="30" x2="100" y2="450"/>
    <line x1="160" y1="30" x2="160" y2="450"/>
    <line x1="220" y1="30" x2="220" y2="450"/>
    <line x1="280" y1="30" x2="280" y2="450"/>
    <line x1="340" y1="30" x2="340" y2="450"/>
    <line x1="400" y1="30" x2="400" y2="450"/>
    <line x1="460" y1="30" x2="460" y2="450"/>
    <line x1="520" y1="30" x2="520" y2="450"/>
    <line x1="580" y1="30" x2="580" y2="450"/>
  </g>
  <line x1="34" y1="370" x2="604" y2="370" class="hv-axis"/>
  <line x1="130" y1="458" x2="130" y2="26" class="hv-axis"/>
  <text x="600" y="357" class="hv-label">x</text>
  <text x="145" y="30" class="hv-label">y</text>
  <path d="M 48 370 C 150 250, 225 80, 305 80 C 385 80, 470 250, 575 370" class="hv-parabola"/>
  <path d="M 40 290 C 110 190, 170 190, 235 290 S 365 390, 430 290 S 540 205, 590 260" class="hv-sine"/>
  <circle cx="490" cy="170" r="88" class="hv-circle"/>
  <line x1="490" y1="170" x2="565" y2="112" class="hv-vector"/>
  <circle cx="565" cy="112" r="5" class="hv-dot"/>
  <text x="520" y="128" class="hv-label">α</text>
  <text x="462" y="300" class="hv-formula">f(x)</text>
  <text x="310" y="48" class="hv-formula">y = f(x)</text>
  <text x="52" y="40" class="hv-label">sin x</text>
</svg>`;
}

function renderTopbar() {
  return `<header class="topbar" id="topbar">
  <button type="button" class="icon-btn menu-btn" id="menuBtn" aria-label="Открыть навигацию" aria-controls="sidebar" aria-expanded="false">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  </button>
  <a class="topbar-brand" href="#start" aria-label="Математика 7–11: на главную">
    <span class="brand-mark" aria-hidden="true">∑</span>
    <span class="brand-text"><strong>Математика</strong><span>7–11 · углублённый</span></span>
  </a>
  <div class="topbar-search" id="searchWrap">
    <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
    <label class="sr-only" for="searchInput">Поиск по справочнику</label>
    <input id="searchInput" type="search" placeholder="Поиск по разделам и задачам…" autocomplete="off" spellcheck="false" aria-controls="searchResults" aria-expanded="false">
    <kbd class="search-shortcut">Ctrl K</kbd>
    <div class="search-results" id="searchResults" role="region" aria-label="Результаты поиска" hidden></div>
  </div>
  <div class="topbar-progress" title="Решённые задачи">
    <span>Решено</span> <strong id="progressSummary">0 / 0</strong>
  </div>
  <button type="button" class="icon-btn" id="themeBtn" aria-label="Переключить тему" title="Тема">
    <svg class="theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 7 7 0 1 0 20.5 15.2Z"/></svg>
    <svg class="theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  </button>
  <button type="button" class="icon-btn" id="printBtn" aria-label="Печать" title="Печать">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z"/></svg>
  </button>
</header>`;
}

function renderSidebar(chapterInfo) {
  const navParts = parts
    .map((part) => {
      const partChapters = chapterInfo.filter((chapter) => chapter.part === part.id);
      if (!partChapters.length) return '';

      const navChapters = partChapters
        .map((chapter) => {
          const sectionLinks = chapter.headings
            .map((heading) => {
              const extraClass = heading.isTasks ? ' nav-task-link' : '';
              return `<a class="nav-section-link${extraClass}" href="#${heading.id}">${escapeHtml(heading.title)}</a>`;
            })
            .join('\n');
          return `<div class="nav-chapter" data-chapter="${chapter.id}">
  <div class="nav-chapter-row">
    <a class="nav-chapter-link" href="#ch-${chapter.id}">
      <span class="nav-num">${String(chapter.num).padStart(2, '0')}</span>
      <span>${escapeHtml(chapter.navTitle)}</span>
    </a>
    <button type="button" class="nav-toggle" aria-expanded="false" aria-label="Показать подразделы раздела ${escapeHtml(chapter.navTitle)}">›</button>
  </div>
  <div class="nav-sections">
    ${sectionLinks}
  </div>
</div>`;
        })
        .join('\n');

      return `<div class="nav-part">
  <div class="nav-part-title">Часть ${part.roman} · ${escapeHtml(part.title)}</div>
  ${navChapters}
</div>`;
    })
    .join('\n');

  return `<aside class="sidebar" id="sidebar" aria-label="Навигация по справочнику">
  <div class="sidebar-head">
    <div>
      <p class="sidebar-kicker">Оглавление</p>
      <p class="sidebar-title">Разделы справочника</p>
    </div>
    <button type="button" class="icon-btn sidebar-close" id="sidebarClose" aria-label="Закрыть навигацию">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <nav class="sidebar-nav" aria-label="Разделы справочника">
    <a class="nav-home" href="#start">Титульная страница</a>
    <a class="nav-contents" href="#contents">Содержание</a>
    ${navParts}
  </nav>
  <div class="sidebar-nav-foot">
    Порядок разделов следует логике математики, а не последовательности прохождения по классам.
  </div>
</aside>`;
}

function renderContents(chapterInfo) {
  const partBlocks = parts
    .map((part) => {
      const partChapters = chapterInfo.filter((chapter) => chapter.part === part.id);
      if (!partChapters.length) return '';

      const cards = partChapters
        .map((chapter) => {
          const topics = chapter.topics
            .map((topic) => `<span class="chapter-card-topic">${escapeHtml(topic)}</span>`)
            .join('');
          return `<a class="chapter-card" href="#ch-${chapter.id}" aria-label="Раздел ${chapter.num}: ${escapeHtml(chapter.title)}">
  <span class="chapter-card-num">${String(chapter.num).padStart(2, '0')}</span>
  <span>
    <span class="chapter-card-title">${escapeHtml(chapter.title)}</span>
    <span class="chapter-card-subtitle">${escapeHtml(chapter.subtitle)}</span>
    <span class="chapter-card-topics">${topics}${chapter.taskCount ? `<span class="chapter-card-topic">${chapter.taskCount} ${plural(chapter.taskCount, 'задача', 'задачи', 'задач')}</span>` : ''}</span>
  </span>
  <span class="chapter-card-arrow" aria-hidden="true">→</span>
</a>`;
        })
        .join('\n');

      return `<section class="part-block" id="${part.id}" aria-labelledby="${part.id}-title">
  <div class="part-heading">
    <span class="part-roman">${part.roman}</span>
    <h3 id="${part.id}-title">${escapeHtml(part.title)}</h3>
  </div>
  <p class="part-note">${escapeHtml(part.note)}</p>
  <div class="contents-grid">
    ${cards}
  </div>
</section>`;
    })
    .join('\n');

  return `<section class="contents-section" id="contents" aria-labelledby="contents-title">
  <div class="section-heading">
    <div>
      <p class="eyebrow">Оглавление</p>
      <h2 id="contents-title">Содержание</h2>
    </div>
    <p>Девятнадцать разделов и семь частей. Внутри каждого раздела — теория, подробный разбор, иллюстрации, краткая шпаргалка и задачи трёх уровней; в части VII собраны исторические очерки и практикум.</p>
  </div>
  ${partBlocks}
</section>`;
}

function renderFront(chapterInfo, totalTopics, totalTasks) {
  return `<section class="hero" id="start" aria-labelledby="hero-title">
  <div class="hero-copy">
    <p class="hero-eyebrow">ФГОС <span></span> 7–11 классы <span></span> углублённый уровень</p>
    <h1 id="hero-title">Математика<em>7–11 · систематический справочник</em></h1>
    <p class="hero-lead">От логики и числовых множеств — к функциям, началам анализа, геометрии и вероятности. Один автономный файл, в котором теория, формулы, графики и практика собраны по логике предмета, а не по классам. Расширенная редакция дополнена подробными разборами и темами из учебников алгебры 7–11 классов.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="#contents">Смотреть содержание</a>
      <a class="btn btn-ghost" href="#ch-logic">Начать с оснований →</a>
    </div>
    <div class="hero-stats" aria-label="Статистика справочника">
      <div class="hero-stat"><strong>${chapters.length}</strong><span>${plural(chapters.length, 'раздел', 'раздела', 'разделов')}</span></div>
      <div class="hero-stat"><strong>${totalTopics}</strong><span>${plural(totalTopics, 'тема', 'темы', 'тем')}</span></div>
      <div class="hero-stat"><strong>${totalTasks}</strong><span>${plural(totalTasks, 'задача', 'задачи', 'задач')}</span></div>
    </div>
  </div>
  <div class="hero-visual">
    ${heroVisual()}
  </div>
</section>

<div class="intro-grid">
  <article class="info-card">
    <span class="info-card-kicker" aria-hidden="true">01</span>
    <h3>Логика вместо классов</h3>
    <p>Разделы выстроены по содержательным линиям: язык математики, числа, алгебра, функции, анализ, геометрия, вероятность. Класс не указан — важна готовность к теме.</p>
  </article>
  <article class="info-card">
    <span class="info-card-kicker" aria-hidden="true">02</span>
    <h3>Теория и разборы</h3>
    <p>Определения, теоремы, формулы, разобранные примеры, графики, подробные разборы, краткая шпаргалка и задачи трёх уровней с ответами и решениями.</p>
  </article>
  <article class="info-card">
    <span class="info-card-kicker" aria-hidden="true">03</span>
    <h3>Работает офлайн</h3>
    <p>Формулы, графики, навигация, поиск и отметки о решении встроены в один HTML-файл. Его можно открыть без интернета, распечатать или сохранить на устройство.</p>
  </article>
</div>

<section class="panel edition-note" id="edition" aria-labelledby="edition-title">
  <p class="eyebrow">Расширенная редакция</p>
  <h2 id="edition-title">Дополнено по учебникам алгебры 7–11 классов</h2>
  <p>В каждом из 17 основных разделов появился подробный разбор: как устроена тема, почему работают формулы, как выбирать метод и какие ошибки встречаются чаще всего. В теорию добавлены темы, которые в школьных учебниках вынесены в отдельные параграфы и дополнения: периодические дроби и приближённые вычисления, сравнения по модулю, диофантовы уравнения, метод Гаусса, дробно-линейная и степенная функции, пределы и число <em>e</em>, функциональные методы, сечения, уравнение плоскости, векторное произведение, закон больших чисел.</p>
  <p>Сверено с учебниками С. М. Никольского и др. (7–10 классы) и Е. П. Кузнецовой и др. (11 класс). Исторические очерки собраны в <a href="#ch-history">разделе 18</a>, источники и перечень добавленных тем — в <a href="#ch-appendix">разделе 17</a>, практикум — в <a href="#ch-practice">разделе 19</a>.</p>
</section>

<section class="panel" id="fgos" aria-labelledby="fgos-title">
  <p class="eyebrow">ФГОС и углублённый уровень</p>
  <h2 id="fgos-title">Структура, которая следует логике предметных результатов</h2>
  <p>Справочник ориентирован на предметные результаты основного и среднего общего образования и учитывает содержание углублённого уровня: доказательства и обоснования, работу с параметрами, исследование функций, производную и интеграл, координатно-векторный метод, вероятность и статистическое мышление.</p>
  <p>Это не нормативный документ и не замена учебнику. Это навигационная карта курса: она помогает увидеть связи между темами и вернуться к нужному понятию, когда оно понадобилось в задаче.</p>
  <div class="curriculum-grid">
    <div class="curriculum-item">
      <span class="curriculum-icon">∀</span>
      <div><strong>Логика и доказательства</strong><span><a href="#ch-logic">Раздел 1</a> · утверждения, кванторы, множества</span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">ℝ</span>
      <div><strong>Числа и вычисления</strong><span><a href="#ch-numbers">Раздел 2</a> · <a href="#ch-expressions">Раздел 3</a></span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">=</span>
      <div><strong>Алгебра</strong><span><a href="#ch-expressions">Раздел 3</a> · <a href="#ch-equations">Раздел 4</a> · <a href="#ch-inequalities">Раздел 5</a></span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">ƒ</span>
      <div><strong>Функции</strong><span><a href="#ch-functions">Раздел 6</a> · <a href="#ch-trigonometry">Раздел 8</a> · <a href="#ch-exponential">Раздел 9</a></span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">∫</span>
      <div><strong>Начала математического анализа</strong><span><a href="#ch-derivative">Раздел 10</a> · <a href="#ch-integral">Раздел 11</a></span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">△</span>
      <div><strong>Геометрия</strong><span><a href="#ch-planimetry">Раздел 12</a> · <a href="#ch-stereometry">Раздел 13</a> · <a href="#ch-coordinates">Раздел 14</a></span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">P</span>
      <div><strong>Вероятность и статистика</strong><span><a href="#ch-probability">Раздел 15</a> · комбинаторика, данные, случайные величины</span></div>
    </div>
    <div class="curriculum-item">
      <span class="curriculum-icon">→</span>
      <div><strong>Математическое моделирование</strong><span><a href="#ch-wordproblems">Раздел 16</a> · движение, работа, проценты, параметры</span></div>
    </div>
  </div>
  <p class="fgos-note">Порядок разделов намеренно не совпадает с порядком классов. Это позволяет возвращаться к одной и той же идее на разных уровнях: например, уравнения снова встречаются в тригонометрии и в начале анализа.</p>
</section>

<section class="panel" id="how" aria-labelledby="how-title">
  <p class="eyebrow">Как работать</p>
  <h2 id="how-title">Четыре шага к уверенному результату</h2>
  <p>Не обязательно читать справочник подряд. Начните с нужного раздела, проверьте понимание задачами и вернитесь к шпаргалке перед контрольной или экзаменом.</p>
  <div class="steps">
    <div class="step"><span class="step-num">1</span><div><strong>Прочитайте теорию и разбор</strong><p>Определения и теоремы собраны в смысловые блоки, а подробный разбор показывает, как применять их в задачах.</p></div></div>
    <div class="step"><span class="step-num">2</span><div><strong>Разберите график</strong><p>Свяжите формулу с изображением: область определения, корни, монотонность, особенности.</p></div></div>
    <div class="step"><span class="step-num">3</span><div><strong>Проверьте себя</strong><p>Решите задачи, откройте ответ и сверьте ход решения. Отмечайте решённые задачи галочкой.</p></div></div>
    <div class="step"><span class="step-num">4</span><div><strong>Повторите по шпаргалке</strong><p>Блок «Коротко о главном» — сжатая версия раздела для быстрого повторения.</p></div></div>
  </div>
</section>`;
}

function renderFooter() {
  return `<footer class="page-footer" id="about">
  <div class="page-footer-inner">
    <div>
      <strong>Математика 7–11 · расширенный систематический справочник</strong><br>
      Учебное пособие для углублённого изучения. Ориентировано на предметные результаты ФГОС ООО и ФГОС СОО. Расширенная редакция сверена с учебниками алгебры 7–11 классов.
    </div>
    <div>
      Редакция 3 · 2026. Прогресс по задачам хранится только в вашем браузере.<br>
      <button type="button" class="footer-reset" id="resetProgress">Сбросить отметки о решении</button>
    </div>
  </div>
</footer>`;
}

// ---------- Сборка ----------
function build() {
  const chapterInfo = [];
  const chapterHtml = chapters
    .map((chapter, index) => renderChapter(chapter, index, chapterInfo))
    .join('\n');

  const totalTopics = chapterInfo.reduce((sum, chapter) => sum + chapter.topicCount, 0);
  const totalTasks = chapterInfo.reduce((sum, chapter) => sum + chapter.taskCount, 0);

  const front = renderFront(chapterInfo, totalTopics, totalTasks);
  const contents = renderContents(chapterInfo);
  const topbar = renderTopbar();
  const sidebar = renderSidebar(chapterInfo);
  const footer = renderFooter();

  const css = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf8');
  const appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Расширенный автономный справочник по математике для 7–11 классов углублённого уровня: подробные разборы, история математики, задачи на исследование, доказательство и повышенной сложности. Сверено с учебниками алгебры 7–11 классов.">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#13213a">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2313213a'/%3E%3Ctext x='32' y='45' text-anchor='middle' font-family='Georgia,serif' font-size='42' fill='%23ffffff'%3E%E2%88%91%3C/text%3E%3C/svg%3E">
<title>Математика 7–11 · расширенный систематический справочник</title>
<script>
(function () {
  try {
    var saved = localStorage.getItem('mathref-theme');
    var theme = saved === 'dark' || saved === 'light' ? saved : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
  }
})();
</script>
<style>
${css}
</style>
</head>
<body>
<a class="skip-link" href="#main">Перейти к содержанию</a>
<div class="reading-progress" aria-hidden="true"><div id="readProgress"></div></div>
${topbar}
<div class="sidebar-overlay" id="sidebarOverlay"></div>
${sidebar}
<main class="main" id="main">
${front}
${contents}
${chapterHtml}
${footer}
</main>
<button type="button" class="to-top" id="toTop" aria-label="Наверх" title="Наверх">↑</button>
<script>
${appJs}
</script>
</body>
</html>
`;

  fs.writeFileSync(outputFile, html, 'utf8');

  if (mathErrors.length) {
    console.error(`\nВнимание: формул с ошибками KaTeX: ${mathErrors.length}`);
    mathErrors.slice(0, 20).forEach((error) => {
      console.error(`— ${error.tex.replace(/\s+/g, ' ').slice(0, 180)}`);
      console.error(`  ${error.message}`);
    });
  }

  console.log(`Готово: ${path.basename(outputFile)}`);
  console.log(`Разделов: ${chapters.length}, тем: ${totalTopics}, задач: ${totalTasks}`);
  console.log(`Размер: ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} КБ`);
  if (mathErrors.length) process.exitCode = 1;
}

build();

