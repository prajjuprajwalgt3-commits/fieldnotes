(function () {
  // 1. Theme Toggle
  var themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('fieldnotes-theme', next);
      } catch (e) {}
    });
  }

  // 2. Mobile Navigation Toggle
  var mobileBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', function () {
      var isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileNav.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Topic & Difficulty Filtering (Home Feed)
  var topicButtons = document.querySelectorAll('[data-filter-topic]');
  var difficultySelect = document.getElementById('difficulty-filter');
  var noteCards = document.querySelectorAll('#notes-grid .note-card');
  var notesCountEl = document.getElementById('notes-count');
  var emptyStateEl = document.getElementById('notes-empty');
  var resetBtn = document.getElementById('reset-filters-btn');

  var activeTopic = 'all';
  var activeDifficulty = 'all';

  function applyFilters() {
    if (!noteCards.length) return;
    var visibleCount = 0;

    noteCards.forEach(function (card) {
      var cardTopic = card.getAttribute('data-topic');
      var cardDiff = card.getAttribute('data-difficulty');
      var matchTopic = activeTopic === 'all' || cardTopic === activeTopic;
      var matchDiff = activeDifficulty === 'all' || cardDiff === activeDifficulty;

      if (matchTopic && matchDiff) {
        card.removeAttribute('hidden');
        visibleCount++;
      } else {
        card.setAttribute('hidden', '');
      }
    });

    if (notesCountEl) {
      notesCountEl.textContent = visibleCount + (visibleCount === 1 ? ' note' : ' notes');
    }
    if (emptyStateEl) {
      if (visibleCount === 0) {
        emptyStateEl.removeAttribute('hidden');
      } else {
        emptyStateEl.setAttribute('hidden', '');
      }
    }
  }

  topicButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      topicButtons.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      activeTopic = btn.getAttribute('data-filter-topic');
      applyFilters();
    });
  });

  if (difficultySelect) {
    difficultySelect.addEventListener('change', function () {
      activeDifficulty = difficultySelect.value;
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      activeTopic = 'all';
      activeDifficulty = 'all';
      topicButtons.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-filter-topic') === 'all');
      });
      if (difficultySelect) difficultySelect.value = 'all';
      applyFilters();
    });
  }

  // 4. Instant Search Modal
  var searchModal = document.getElementById('search-modal');
  var searchOpenBtn = document.getElementById('search-open-btn');
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');
  var closeTriggers = document.querySelectorAll('[data-close-search]');
  var searchIndex = null;

  function loadSearchIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    var url = window.FIELDNOTES_SEARCH_URL || '/search.json';
    return fetch(url)
      .then(function (res) { return res.json(); })
      .then(function (data) {
        searchIndex = data;
        return data;
      })
      .catch(function () {
        return [];
      });
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.removeAttribute('hidden');
    loadSearchIndex();
    setTimeout(function () {
      if (searchInput) searchInput.focus();
    }, 20);
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.setAttribute('hidden', '');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<p class="search-empty">Type to search across all shared notes and study guides.</p>';
      return;
    }

    var items = (searchIndex || []).filter(function (item) {
      var haystack = [
        item.title,
        item.topic,
        item.summary,
        item.author,
        (item.tags || []).join(' ')
      ].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (!items.length) {
      searchResults.innerHTML = '<p class="search-empty">No matching notes or guides found.</p>';
      return;
    }

    searchResults.innerHTML = items.slice(0, 12).map(function (item) {
      var typeLabel = item.type === 'guide' ? 'Study Guide' : 'Note';
      return (
        '<a class="search-result-item" href="' + escapeHtml(item.url) + '">' +
          '<div class="search-result-meta">' + escapeHtml(typeLabel) + ' · ' + escapeHtml(item.topic) + ' · ' + escapeHtml(item.reading_time) + '</div>' +
          '<div class="search-result-title">' + escapeHtml(item.title) + '</div>' +
          '<div class="search-result-summary">' + escapeHtml(item.summary) + '</div>' +
        '</a>'
      );
    }).join('');
  }

  if (searchOpenBtn) {
    searchOpenBtn.addEventListener('click', openSearch);
  }

  closeTriggers.forEach(function (el) {
    el.addEventListener('click', closeSearch);
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      loadSearchIndex().then(function () {
        renderSearchResults(searchInput.value);
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    var inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.key === '/' && !inInput) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && searchModal && !searchModal.hasAttribute('hidden')) {
      closeSearch();
    }
  });

  // 5. Auto-generated Table of Contents
  var proseEl = document.getElementById('article-prose');
  var tocPanel = document.getElementById('toc-panel');
  var tocList = document.getElementById('toc-list');

  if (proseEl && tocPanel && tocList) {
    var headings = proseEl.querySelectorAll('h2, h3');
    if (headings.length >= 2) {
      var fragment = document.createDocumentFragment();
      headings.forEach(function (h, idx) {
        if (!h.id) {
          h.id = 'section-' + idx + '-' + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        }
        var link = document.createElement('a');
        link.href = '#' + h.id;
        link.textContent = h.textContent;
        link.className = 'toc-link' + (h.tagName === 'H3' ? ' is-sub' : '');
        fragment.appendChild(link);
      });
      tocList.appendChild(fragment);
      tocPanel.removeAttribute('hidden');
    }
  }

  // 6. Copy Link Button
  var copyBtn = document.getElementById('copy-link-btn');
  var copyLabel = document.getElementById('copy-link-label');
  if (copyBtn && copyLabel) {
    var defaultText = copyLabel.textContent;
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          copyLabel.textContent = 'Link copied!';
          setTimeout(function () {
            copyLabel.textContent = defaultText;
          }, 1800);
        });
      }
    });
  }
})();
