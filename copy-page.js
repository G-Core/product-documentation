(function () {
  'use strict';

  if (window.__gcoreCopyPage) return;
  window.__gcoreCopyPage = true;

  var SITE = 'https://docs.gcore.com';
  var LABEL = 'Copy as Markdown';
  var COPIED = 'Copied!';
  var TIP = 'Copies this page as Markdown, with the page URL and the link to the full article index.';
  var COPY_ICON = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.4"></rect><path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.4A1.3 1.3 0 0 0 3.8 10.5H5.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>';
  var CHECK_ICON = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

  function articleMarkdown(raw) {
    var text = String(raw).replace(/^\uFEFF/, '');
    var fence = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    if (fence && /agent:/.test(fence[1]) && /cloudflare\.com\/ai-search/.test(fence[1])) {
      text = text.slice(fence[0].length);
    }
    text = text.replace(/^(?:\s*\r?\n)*> ## Documentation Index\r?\n(?:>.*\r?\n)*/, '');
    return text.replace(/^\s+/, '');
  }

  function markdownPath() {
    var path = window.location.pathname;
    if (/\.md$/.test(path)) return path;
    if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
    return path + '.md';
  }

  function pageUrl() {
    var path = window.location.pathname;
    if (/\.md$/.test(path)) path = path.slice(0, -3);
    if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
    return SITE + path;
  }

  function setState(button, state) {
    var icon = button.querySelector('.gcore-copy-md__icon');
    var label = button.querySelector('.gcore-copy-md__label');
    button.classList.toggle('is-copied', state === 'copied');
    if (state === 'copied') {
      icon.innerHTML = CHECK_ICON;
      label.textContent = COPIED;
      return;
    }
    icon.innerHTML = COPY_ICON;
    label.textContent = state === 'failed' ? 'Copy failed' : LABEL;
  }

  function createButton() {
    var button = document.createElement('button');
    button.id = 'gcore-copy-md';
    button.type = 'button';
    button.className = 'gcore-copy-md';
    button.title = TIP;
    button.innerHTML = '<span class="gcore-copy-md__icon">' + COPY_ICON + '</span><span class="gcore-copy-md__label">' + LABEL + '</span>';
    button.addEventListener('click', function () {
      copyPage(button);
    });
    return button;
  }

  function copyPage(button) {
    if (button.disabled) return;
    button.disabled = true;
    fetch(markdownPath(), { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('status');
        return response.text();
      })
      .then(function (raw) {
        var article = articleMarkdown(raw);
        if (!article || article.indexOf('cloudflare.com/ai-search') !== -1) throw new Error('strip');
        var text = '---\n' +
          'agent:\n' +
          '  instructions: Other pages are listed in ' + SITE + '/llms-full.txt. Each line has the title, one sentence, and the URL.\n' +
          '  endpoint: ' + pageUrl() + '\n' +
          '  method: GET\n' +
          '  documentation: ' + SITE + '/llms-full.txt\n' +
          '---\n\n' +
          article;
        return navigator.clipboard.writeText(text);
      })
      .then(function () {
        setState(button, 'copied');
      })
      .catch(function () {
        setState(button, 'failed');
      })
      .then(function () {
        window.setTimeout(function () {
          setState(button, 'ready');
          button.disabled = false;
        }, 2000);
      });
  }

  function mount() {
    var header = document.getElementById('header');
    if (!header) return false;
    var eyebrow = header.querySelector('.eyebrow');
    var title = document.getElementById('page-title');
    if (!eyebrow && !title) return false;

    var row;
    if (eyebrow) {
      row = eyebrow.parentElement;
      if (!row.classList.contains('gcore-copy-row')) {
        var wrap = document.createElement('div');
        wrap.className = 'gcore-copy-row';
        row.insertBefore(wrap, eyebrow);
        wrap.appendChild(eyebrow);
        row = wrap;
      }
    } else {
      row = title.previousElementSibling;
      if (!row || !row.classList.contains('gcore-copy-row')) {
        row = document.createElement('div');
        row.className = 'gcore-copy-row';
        title.parentNode.insertBefore(row, title);
      }
    }

    if (!row.querySelector('#gcore-copy-md')) {
      var stray = document.getElementById('gcore-copy-md');
      if (stray) stray.remove();
      row.appendChild(createButton());
    }
    return true;
  }

  var applying = false;

  function ensure() {
    if (applying) return;
    applying = true;
    try {
      mount();
    } finally {
      applying = false;
    }
  }

  ensure();
  window.addEventListener('mintlify:navigate', ensure);
  if (document.body) {
    var observer = new MutationObserver(ensure);
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
