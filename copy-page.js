(function () {
  'use strict';

  if (window.__gcoreCopyPage) return;
  window.__gcoreCopyPage = true;

  var SITE = 'https://docs.gcore.com';
  var LABEL = 'Copy as Markdown';
  var TIP = 'Copies this page as Markdown, with the page URL and the link to the full article index.';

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
    if (path.length > 1 && path.charAt(path.length - 1) === '/') {
      path = path.slice(0, -1);
    }
    return path + '.md';
  }

  function pageUrl() {
    var path = window.location.pathname;
    if (/\.md$/.test(path)) path = path.slice(0, -3);
    if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
    return SITE + path;
  }

  function labelOf(button) {
    return button.querySelector('[data-layout-item="toc-button-label"]') || button;
  }

  function labelButton(button) {
    var label = labelOf(button);
    var text = label.textContent;
    if (text !== 'Copied' && text !== 'Copy failed' && text !== LABEL) {
      label.textContent = LABEL;
    }
    if (button.title !== TIP) button.title = TIP;
  }

  function labelButtons() {
    var buttons = document.querySelectorAll('button[data-variant="copy"]');
    for (var i = 0; i < buttons.length; i++) labelButton(buttons[i]);
  }

  function copyPage(button) {
    var label = labelOf(button);
    labelButton(button);
    button.disabled = true;
    fetch(markdownPath(), { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('status');
        return response.text();
      })
      .then(function (raw) {
        var article = articleMarkdown(raw);
        if (!article || article.indexOf('cloudflare.com/ai-search') !== -1) {
          throw new Error('strip');
        }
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
        label.textContent = 'Copied';
      })
      .catch(function () {
        label.textContent = 'Copy failed';
      })
      .then(function () {
        window.setTimeout(function () {
          label.textContent = LABEL;
          button.disabled = false;
        }, 2000);
      });
  }

  labelButtons();
  window.addEventListener('mintlify:navigate', labelButtons);
  if (document.body) {
    var observer = new MutationObserver(labelButtons);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('button[data-variant="copy"]') : null;
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    copyPage(button);
  }, true);
})();
