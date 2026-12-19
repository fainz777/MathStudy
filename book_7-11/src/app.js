(function () {
  'use strict';

  const PROGRESS_KEY = 'mathref-progress-v1';
  const THEME_KEY = 'mathref-theme';
  const desktopQuery = window.matchMedia('(min-width: 1081px)');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // ---------- Тема ----------
  const themeButton = $('#themeBtn');

  function readTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (error) {
      // localStorage может быть недоступен при открытии файла в некоторых браузерах
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeButton) {
      themeButton.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
      );
      themeButton.setAttribute('title', theme === 'dark' ? 'Светлая тема' : 'Тёмная тема');
    }
  }

  applyTheme(readTheme());

  if (themeButton) {
    themeButton.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        // игнорируем
      }
    });
  }

  // ---------- Мобильная навигация ----------
  const sidebar = $('#sidebar');
  const overlay = $('#sidebarOverlay');
  const menuButton = $('#menuBtn');
  const sidebarClose = $('#sidebarClose');
  const body = document.body;

  function openSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('is-open');
    overlay.classList.add('is-visible');
    body.classList.add('no-scroll');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    body.classList.remove('no-scroll');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  }

  if (menuButton) {
    menuButton.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('is-open')) closeSidebar();
      else openSidebar();
    });
  }
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);
  if (sidebar) {
    sidebar.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link && !desktopQuery.matches) closeSidebar();
    });
  }
  window.addEventListener('resize', () => {
    if (desktopQuery.matches) closeSidebar();
  });

  // ---------- Раскрытие подразделов в навигации ----------
  $$('.nav-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const chapter = button.closest('.nav-chapter');
      if (!chapter) return;
      const open = chapter.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // ---------- The task progress and self-check ----------
  let progress = {};
  try {
    progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') || {};
  } catch (error) {
    progress = {};
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (error) {
      // игнорируем
    }
  }

  function getTaskCards() {
    return $$('.task-card');
  }

  function updateProgressCounters() {
    const cards = getTaskCards();
    const done = cards.filter((card) => progress[card.dataset.taskKey]).length;
    const summary = $('#progressSummary');
    if (summary) summary.textContent = `${done} / ${cards.length}`;

    $$('.tasks-block').forEach((block) => {
      const blockCards = $$('.task-card', block);
      const blockDone = blockCards.filter((card) => progress[card.dataset.taskKey]).length;
      const count = $('.task-progress-count', block);
      const total = $('.task-total', block);
      if (count) count.textContent = String(blockDone);
      if (total) total.textContent = String(blockCards.length);
    });

    cards.forEach((card) => {
      const checkbox = $('.task-done input', card);
      const isDone = Boolean(progress[card.dataset.taskKey]);
      if (checkbox) checkbox.checked = isDone;
      card.classList.toggle('is-done', isDone);
    });
  }

  $$('.task-done input').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const card = checkbox.closest('.task-card');
      const key = card ? card.dataset.taskKey : checkbox.dataset.taskKey;
      if (!key) return;
      if (checkbox.checked) progress[key] = true;
      else delete progress[key];
      saveProgress();
      updateProgressCounters();
    });
  });

  const resetButton = $('#resetProgress');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      const confirmed = window.confirm('Сбросить отметки о решении всех задач? Это действие нельзя отменить.');
      if (!confirmed) return;
      progress = {};
      saveProgress();
      updateProgressCounters();
    });
  }

  // ---------- Фильтры задач и показ ответов ----------
  function visibleTaskCards(block) {
    return $$('.task-card:not([hidden])', block);
  }

  function updateToggleAllLabel(block) {
    const button = $('.task-toggle-all', block);
    if (!button) return;
    const details = visibleTaskCards(block).flatMap((card) => $$('details', card));
    const hasClosed = details.some((detail) => !detail.open);
    button.textContent = hasClosed ? 'Показать ответы' : 'Скрыть ответы';
  }

  function applyTaskFilter(block, filter) {
    const cards = $$('.task-card', block);
    $$('.filter-btn', block).forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    cards.forEach((card) => {
      let matches = true;
      if (filter === 'recommended') matches = card.dataset.recommended === 'true';
      else if (filter !== 'all') matches = card.dataset.level === filter;
      card.hidden = !matches;
    });

    const empty = $('.tasks-empty', block);
    if (empty) empty.hidden = cards.some((card) => !card.hidden);
    updateToggleAllLabel(block);
  }

  $$('.tasks-block').forEach((block) => {
    $$('.filter-btn', block).forEach((button) => {
      button.addEventListener('click', () => applyTaskFilter(block, button.dataset.filter));
    });
    const toggleAll = $('.task-toggle-all', block);
    if (toggleAll) {
      toggleAll.addEventListener('click', () => {
        const details = visibleTaskCards(block).flatMap((card) => $$('details', card));
        const shouldOpen = details.some((detail) => !detail.open);
        details.forEach((detail) => {
          detail.open = shouldOpen;
        });
        updateToggleAllLabel(block);
      });
    }
  });

  $$('.task-card details').forEach((detail) => {
    detail.addEventListener('toggle', () => {
      const block = detail.closest('.tasks-block');
      if (block) updateToggleAllLabel(block);
    });
  });

  updateProgressCounters();

  // ---------- Прогресс чтения, оглавление, кнопка «вверх» ----------
  const readProgress = $('#readProgress');
  const toTop = $('#toTop');
  const chapterSections = $$('.chapter');
  let lastActiveChapterId = null;

  function setActiveNavigation() {
    if (!chapterSections.length) return;
    const top = window.scrollY + ($('#topbar')?.offsetHeight || 0) + 135;
    let currentChapter = null;
    let currentHeading = null;

    chapterSections.forEach((section) => {
      const topPosition = section.getBoundingClientRect().top + window.scrollY;
      if (topPosition <= top) currentChapter = section;
    });

    if (currentChapter) {
      $$('h3[id]', currentChapter).forEach((heading) => {
        const position = heading.getBoundingClientRect().top + window.scrollY;
        if (position <= top) currentHeading = heading;
      });
    }

    const currentId = currentChapter ? currentChapter.dataset.chapter : null;
    const headingId = currentHeading ? currentHeading.id : null;

    $$('.nav-chapter').forEach((item) => {
      item.classList.toggle('is-active', item.dataset.chapter === currentId);
    });
    $$('.nav-section-link').forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${headingId}`);
    });

    if (currentId && currentId !== lastActiveChapterId) {
      lastActiveChapterId = currentId;
      const navChapter = document.querySelector(`.nav-chapter[data-chapter="${currentId}"]`);

      $$('.nav-chapter').forEach((item) => {
        if (item === navChapter) return;
        item.classList.remove('is-open');
        const otherToggle = $('.nav-toggle', item);
        if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
      });

      if (navChapter) {
        navChapter.classList.add('is-open');
        const toggle = $('.nav-toggle', navChapter);
        if (toggle) toggle.setAttribute('aria-expanded', 'true');

        const sidebarNav = $('.sidebar-nav');
        if (sidebarNav) {
          const navRect = sidebarNav.getBoundingClientRect();
          const chapterRect = navChapter.getBoundingClientRect();
          if (chapterRect.top < navRect.top + 8 || chapterRect.bottom > navRect.bottom - 8) {
            sidebarNav.scrollTop += chapterRect.top - navRect.top - 28;
          }
        }
      }
    }
  }

  let animationRequested = false;
  function onScroll() {
    if (animationRequested) return;
    animationRequested = true;
    window.requestAnimationFrame(() => {
      animationRequested = false;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      if (readProgress) readProgress.style.width = `${percentage * 100}%`;
      if (toTop) toTop.classList.toggle('is-visible', window.scrollY > 720);
      setActiveNavigation();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Печать ----------
  let printDetailsState = null;

  function openDetailsForPrint() {
    if (printDetailsState) return;
    const details = $$('details');
    printDetailsState = details.map((detail) => detail.open);
    details.forEach((detail) => {
      detail.open = true;
    });
  }

  function restoreDetailsAfterPrint() {
    if (!printDetailsState) return;
    const details = $$('details');
    details.forEach((detail, index) => {
      detail.open = Boolean(printDetailsState[index]);
    });
    printDetailsState = null;
  }

  window.addEventListener('beforeprint', openDetailsForPrint);
  window.addEventListener('afterprint', restoreDetailsAfterPrint);

  const printButton = $('#printBtn');
  if (printButton) {
    printButton.addEventListener('click', () => {
      openDetailsForPrint();
      window.print();
    });
  }

  // ---------- Поиск ----------
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const searchWrap = $('#searchWrap');
  let searchIndex = [];
  let activeSearchIndex = -1;
  let searchTimer = null;

  function normalizeText(value) {
    return String(value || '')
      .toLocaleLowerCase('ru')
      .replace(/ё/g, 'е')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cloneText(node) {
    if (!node) return '';
    const clone = node.cloneNode(true);
    clone.querySelectorAll('annotation, script, style, .heading-anchor, .task-toolbar, .task-progress, .task-done, button, .search-results').forEach((el) => el.remove());
    clone.querySelectorAll('details').forEach((el) => el.remove());
    return (clone.textContent || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildSearchIndex() {
    searchIndex = [];

    chapterSections.forEach((section) => {
      const title = $('h2', section)?.textContent || '';
      const subtitle = $('.chapter-subtitle', section)?.textContent || '';
      searchIndex.push({
        type: 'Раздел',
        title: title.replace(/\s+/g, ' ').trim(),
        id: section.id,
        text: normalizeText(`${subtitle} ${cloneText($('.chapter-body', section)).slice(0, 2000)}`)
      });

      $$('h3[id]', section).forEach((heading) => {
        let text = '';
        let sibling = heading.nextElementSibling;
        while (sibling && sibling.tagName !== 'H3' && !sibling.classList.contains('chapter-footer')) {
          text += ` ${cloneText(sibling)}`;
          sibling = sibling.nextElementSibling;
        }
        const headingText = cloneText(heading);
        const isTasks = normalizeText(headingText).includes('задачи для отработки');
        searchIndex.push({
          type: 'Тема',
          title: headingText,
          id: heading.id,
          text: isTasks ? '' : normalizeText(text)
        });
      });

      $$('.task-card', section).forEach((card) => {
        const body = $('.task-body', card);
        searchIndex.push({
          type: 'Задача',
          title: $('.task-num', card)?.textContent || 'Задача',
          id: card.id,
          text: normalizeText(cloneText(body))
        });
      });
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function termToPattern(term) {
    return escapeRegExp(term).replace(/е/g, '[её]');
  }

  function highlightText(text, terms) {
    const pattern = new RegExp(`(${terms.map(termToPattern).join('|')})`, 'gi');
    let result = '';
    let lastIndex = 0;
    let match;
    while ((match = pattern.exec(text))) {
      if (!match[0]) {
        pattern.lastIndex += 1;
        continue;
      }
      result += escapeHtml(text.slice(lastIndex, match.index));
      result += `<mark>${escapeHtml(match[0])}</mark>`;
      lastIndex = match.index + match[0].length;
    }
    result += escapeHtml(text.slice(lastIndex));
    return result;
  }

  function searchSnippet(text, terms) {
    const normalized = normalizeText(text);
    let position = -1;
    terms.forEach((term) => {
      const index = normalized.indexOf(term);
      if (index !== -1 && (position === -1 || index < position)) position = index;
    });
    if (position === -1) return '';
    const start = Math.max(0, position - 85);
    const end = Math.min(text.length, position + 170);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < text.length ? '…' : '';
    return prefix + highlightText(text.slice(start, end), terms) + suffix;
  }

  function renderSearchResults(terms) {
    if (!searchResults) return;
    const results = searchIndex
      .map((entry) => {
        const normalizedTitle = normalizeText(entry.title);
        const normalizedBody = entry.text;
        let score = 0;
        let matchesAll = true;
        terms.forEach((term) => {
          const inTitle = normalizedTitle.includes(term);
          const occurrences = normalizedBody.split(term).length - 1;
          if (!inTitle && !occurrences) matchesAll = false;
          score += (inTitle ? 8 : 0) + occurrences;
        });
        return { ...entry, score, matchesAll };
      })
      .filter((entry) => entry.matchesAll)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14);

    if (!results.length) {
      activeSearchIndex = -1;
      searchResults.innerHTML = '<div class="search-empty">По запросу ничего не найдено. Попробуйте другое слово или проверьте написание.</div>';
      searchResults.hidden = false;
      searchInput.setAttribute('aria-expanded', 'true');
      return;
    }

    activeSearchIndex = 0;
    searchResults.innerHTML = results
      .map((entry, index) => {
        const snippet = searchSnippet(entry.text, terms) || searchSnippet(entry.title, terms);
        return `<a class="search-result${index === 0 ? ' is-active' : ''}" href="#${escapeHtml(entry.id)}" data-result-index="${index}">
          <span class="search-result-type">${escapeHtml(entry.type)}</span>
          <span class="search-result-title">${highlightText(entry.title, terms)}</span>
          <span class="search-result-snippet">${snippet || 'Открыть раздел'}</span>
        </a>`;
      })
      .join('');
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  }

  function runSearch() {
    if (!searchInput || !searchResults) return;
    const query = normalizeText(searchInput.value);
    if (query.length < 2) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      searchInput.setAttribute('aria-expanded', 'false');
      activeSearchIndex = -1;
      return;
    }
    const terms = query.split(' ').filter(Boolean);
    renderSearchResults(terms);
  }

  function hideSearchResults() {
    if (!searchResults) return;
    searchResults.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    activeSearchIndex = -1;
  }

  function focusSearchResult(index) {
    if (!searchResults) return;
    const items = $$('.search-result', searchResults);
    if (!items.length) return;
    activeSearchIndex = (index + items.length) % items.length;
    items.forEach((item, itemIndex) => item.classList.toggle('is-active', itemIndex === activeSearchIndex));
    items[activeSearchIndex].scrollIntoView({ block: 'nearest' });
  }

  if (searchInput && searchResults) {
    buildSearchIndex();

    searchInput.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(runSearch, 90);
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        focusSearchResult(activeSearchIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        focusSearchResult(activeSearchIndex - 1);
      } else if (event.key === 'Enter') {
        const items = $$('.search-result', searchResults);
        if (items.length) {
          event.preventDefault();
          items[Math.max(0, activeSearchIndex)].click();
        }
      } else if (event.key === 'Escape') {
        hideSearchResults();
        searchInput.blur();
      }
    });

    searchResults.addEventListener('click', (event) => {
      const link = event.target.closest('.search-result');
      if (link) hideSearchResults();
    });

    document.addEventListener('click', (event) => {
      if (searchWrap && !searchWrap.contains(event.target)) hideSearchResults();
    });

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
        if (searchInput.value.length >= 2) runSearch();
      } else if (event.key === 'Escape') {
        if (sidebar && sidebar.classList.contains('is-open')) closeSidebar();
        hideSearchResults();
      }
    });
  }

  // ---------- Кнопка «наверх» / мелочи ----------
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!desktopQuery.matches) closeSidebar();
    });
  });
})();
