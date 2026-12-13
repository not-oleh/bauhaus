/* Bauhaus Kinetic Engine (MIT, © 2026 Oleh Hnatkovskyi)
   Zero-dependency controller for: 90° mechanical tile rotation & mosaic
   permutation, architectural construction-grid overlay toggle, discipline
   filtering, and nocturnal dark-mode toggle. */
(() => {
  const root = document.querySelector('[data-bh-root]') || document.documentElement;
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Interactive 90-degree mechanical tile rotation */
  const tiles = Array.from(document.querySelectorAll('.bh-tile'));
  tiles.forEach((tile) => {
    const svg = tile.querySelector('svg');
    if (!svg) return;
    let deg = parseInt(tile.dataset.rot || '0', 10) || 0;
    svg.style.transform = `rotate(${deg}deg)`;
    tile.addEventListener('click', () => {
      deg += 90;
      tile.dataset.rot = String(deg);
      svg.style.transform = `rotate(${deg}deg)`;
    });
  });

  /* 2. Permute Mosaic button (choreographs curated 90° mechanical rotations) */
  let presetIdx = 0;
  const presets = [
    [0, 90, 180, 270, 90, 0, 270, 180, 180, 270, 0, 90, 270, 180, 90, 0],
    [90, 180, 90, 0, 270, 90, 180, 270, 0, 180, 90, 180, 180, 0, 270, 90],
    [180, 0, 270, 90, 0, 180, 90, 270, 90, 270, 180, 0, 270, 90, 0, 180],
    [270, 90, 0, 180, 180, 270, 0, 90, 270, 0, 90, 180, 0, 90, 180, 270],
  ];
  document.querySelectorAll('[data-bh-permute]').forEach((btn) => {
    btn.addEventListener('click', () => {
      presetIdx = (presetIdx + 1) % presets.length;
      const pattern = presets[presetIdx];
      tiles.forEach((tile, i) => {
        const svg = tile.querySelector('svg');
        if (!svg) return;
        const cur = parseInt(tile.dataset.rot || '0', 10) || 0;
        const next = cur + 90 + (pattern[i % pattern.length] === cur % 360 ? 90 : pattern[i % pattern.length] - (cur % 360));
        const apply = () => {
          tile.dataset.rot = String(next);
          svg.style.transform = `rotate(${next}deg)`;
        };
        if (reducedMotion()) apply();
        else window.setTimeout(apply, (i % 4) * 40 + Math.floor(i / 4) * 35);
      });
    });
  });

  /* 3. Architectural 12-column construction grid overlay toggle */
  const gridBtn = document.querySelector('[data-bh-toggle-grid]');
  const ensureOverlay = () => {
    if (document.querySelector('.bh-grid-overlay')) return;
    const ov = document.createElement('div');
    ov.className = 'bh-grid-overlay';
    ov.setAttribute('aria-hidden', 'true');
    for (let i = 1; i <= 12; i++) {
      const col = document.createElement('span');
      col.textContent = String(i).padStart(2, '0');
      ov.appendChild(col);
    }
    document.body.appendChild(ov);
  };
  const syncGrid = (on) => {
    if (on) ensureOverlay();
    root.dataset.grid = on ? 'on' : 'off';
    if (gridBtn) gridBtn.setAttribute('aria-pressed', String(on));
  };
  if (gridBtn) {
    syncGrid(root.dataset.grid === 'on');
    gridBtn.addEventListener('click', () => syncGrid(root.dataset.grid !== 'on'));
  }

  /* 4. Discipline filter tabs ([data-bh-filter] -> [data-bh-item]) */
  const filterTabs = Array.from(document.querySelectorAll('[data-bh-filter]'));
  const filterItems = Array.from(document.querySelectorAll('[data-bh-item]'));
  if (filterTabs.length && filterItems.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.bhFilter;
        filterTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        filterItems.forEach((item) => {
          const match = key === 'all' || item.dataset.bhItem === key;
          item.hidden = !match;
        });
      });
    });
  }

  /* 5. Nocturnal Kinetik dark-mode toggle */
  const themeBtn = document.querySelector('[data-bh-toggle-theme]');
  const syncTheme = () => {
    if (!themeBtn) return;
    const dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.textContent = dark ? 'Day' : 'Night';
  };
  const params = new URLSearchParams(location.search);
  const urlTheme = params.get('theme');
  if (urlTheme === 'dark' || urlTheme === 'light') root.dataset.theme = urlTheme;
  if (params.get('grid') === 'on') syncGrid(true);
  if (themeBtn) {
    syncTheme();
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('bh-theme', next); } catch {}
      syncTheme();
    });
  }
})();
