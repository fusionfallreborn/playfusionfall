(function () {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const slides = Array.from(document.querySelectorAll('[data-spot-slide]'));
  const thumbs = Array.from(document.querySelectorAll('[data-spot-thumb]'));
  const countEl = document.getElementById('spot-count');
  const prevBtn = document.getElementById('spot-prev');
  const nextBtn = document.getElementById('spot-next');
  const stage = document.getElementById('spot-stage');
  if (slides.length > 1) {
    let idx = 0;
    let timer = null;
    const show = function (n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.hidden = (i !== idx); });
      thumbs.forEach(function (t, i) { t.setAttribute('aria-pressed', i === idx ? 'true' : 'false'); });
      if (countEl) countEl.textContent = (idx + 1) + ' / ' + slides.length;
    };
    thumbs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { show(idx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(idx + 1); });
    const startAuto = function () {
      clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 5500);
    };
    startAuto();
    if (stage) {
      stage.addEventListener('mouseenter', function () { clearInterval(timer); });
      stage.addEventListener('mouseleave', startAuto);
    }
  }

  const probeEl = document.querySelector('[data-fforg-probe]');
  if (probeEl) {
    const t0 = performance.now();
    fetch('https://fusionfall.org/favicon.ico', { mode: 'no-cors', cache: 'no-store' })
      .then(function () {
        const ms = Math.max(8, Math.round(performance.now() - t0));
        probeEl.innerHTML = '<span class="dot-live"></span>FusionFall.org Live 24/7 · ' + ms + ' ms';
      })
      .catch(function () {});
  }

  const diagBox = document.getElementById('ff-device-benchmark');
  if (diagBox) {
    let gl2 = false, gpu = 'Standard Graphics Adapter', maxTex = 0;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2');
      if (gl) {
        gl2 = true;
        maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0;
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      }
    } catch (e) {}
    const wasm = typeof WebAssembly === 'object' && typeof WebAssembly.instantiate === 'function';
    const cores = navigator.hardwareConcurrency || '4+';
    const ua = navigator.userAgent || '';
    let os = 'Desktop / Modern OS';
    if (/CrOS/.test(ua)) os = 'Chromebook (ChromeOS)';
    else if (/Android/.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/.test(ua)) os = 'iPhone / iPad';
    else if (/Mac OS X/.test(ua)) os = 'Mac (macOS)';
    else if (/Windows/.test(ua)) os = 'Windows PC';
    else if (/Linux/.test(ua)) os = 'Linux';

    const ready = gl2 && wasm;
    diagBox.innerHTML =
      '<div class="meta-kv">' +
      '<div><span>Detected Device</span><strong>' + os + ' (' + cores + ' threads)</strong></div>' +
      '<div><span>Browser 3D Status</span><strong>' + (ready ? 'Ready for 60 FPS Browser Play on FusionFall.org' : 'Enable Hardware Acceleration') + '</strong></div>' +
      '<div><span>Graphics Renderer</span><strong>' + String(gpu).replace(/[<>&]/g, '') + '</strong></div>' +
      '<div><span>Max Texture Size</span><strong>' + (maxTex ? maxTex + ' px' : 'Standard') + '</strong></div>' +
      '</div>';
  }

  const filterInput = document.getElementById('guide-live-filter');
  const filterCount = document.getElementById('guide-filter-count');
  if (filterInput) {
    const cards = Array.from(document.querySelectorAll('.hub-grid .hub-card'));
    filterInput.addEventListener('input', function () {
      const q = (filterInput.value || '').trim().toLowerCase();
      let shown = 0;
      cards.forEach(function (c) {
        const match = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
        c.hidden = !match;
        if (match) shown++;
      });
      if (filterCount) filterCount.textContent = shown + ' guides shown';
    });
  }

})();
