(function () {
  'use strict';

  if (window.__gcoreCopyPage) return;
  window.__gcoreCopyPage = true;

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

  function labelOf(button) {
    return button.querySelector('[data-layout-item="toc-button-label"]') || button;
  }

  function copyPage(button) {
    var label = labelOf(button);
    var original = label.textContent;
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
        return navigator.clipboard.writeText(article);
      })
      .then(function () {
        label.textContent = 'Copied';
      })
      .catch(function () {
        label.textContent = 'Copy failed';
      })
      .then(function () {
        window.setTimeout(function () {
          label.textContent = original;
          button.disabled = false;
        }, 2000);
      });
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
