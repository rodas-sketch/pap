(function () {
  var storageKey = 'adfs-view-mode';

  function savedMode() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved === 'desktop' || saved === 'mobile') return saved;
    } catch (_) {}
    return 'desktop';
  }

  function applyMode(mode) {
    document.body.classList.toggle('mobile-preview', mode === 'mobile');
    document.documentElement.classList.toggle('mobile-preview-mode', mode === 'mobile');
    var buttons = document.querySelectorAll('.view-switcher__botao');
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
  }

  function setMode(mode) {
    applyMode(mode);
    try { localStorage.setItem(storageKey, mode); } catch (_) {}
  }

  function createSwitcher() {
    if (document.querySelector('.view-switcher')) return;
    var mode = savedMode();

    var switcher = document.createElement('div');
    switcher.className = 'view-switcher';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Modo de visualização');
    switcher.innerHTML =
      '<button class="view-switcher__botao" type="button" data-mode="desktop" title="Modo Computador" aria-label="Modo Computador">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"></rect><path d="M8 20h8M12 16v4"></path></svg></button>' +
      '<button class="view-switcher__botao" type="button" data-mode="mobile" title="Modo Telemóvel" aria-label="Modo Telemóvel">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M11 18h2"></path></svg></button>';

    switcher.addEventListener('click', function (event) {
      var button = event.target.closest('.view-switcher__botao');
      if (!button) return;
      setMode(button.dataset.mode);
    });
    document.body.appendChild(switcher);
    applyMode(mode);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createSwitcher);
  } else {
    createSwitcher();
  }
})();
