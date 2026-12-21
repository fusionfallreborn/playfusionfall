(function () {
  // 1. Mobile Hamburger Menu Toggle
  const toggle = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // 2. Interactive Server Filter Pills
  const btns = document.querySelectorAll('[data-filter-btn]');
  const cards = document.querySelectorAll('[data-server-tags]');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const tag = btn.getAttribute('data-filter-btn');
      cards.forEach(function (c) {
        const tags = (c.getAttribute('data-server-tags') || '').split(',');
        c.style.display = (tag === 'all' || tags.indexOf(tag) !== -1) ? '' : 'none';
      });
    });
  });

  // 3. Real Client-Side Browser HTTPS Status Check
  const probes = document.querySelectorAll('[data-live-probe]');
  probes.forEach(function (el) {
    const url = el.getAttribute('data-live-probe');
    if (!url) return;
    const t0 = performance.now();
    const ctrl = new AbortController();
    const timer = setTimeout(function () { ctrl.abort(); }, 6500);
    fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(function () {
        clearTimeout(timer);
        const ms = Math.max(8, Math.round(performance.now() - t0));
        el.innerHTML = '<span class="pulse-dot"></span> Online · ' + ms + ' ms';
      })
      .catch(function () {
        clearTimeout(timer);
      });
  });

  // 4. Instant Device & Browser 3D Readiness Check (on /device-check/)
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
    let os = 'Modern Desktop / Device';
    if (/CrOS/.test(ua)) os = 'Chromebook (ChromeOS)';
    else if (/Android/.test(ua)) os = 'Android Phone / Tablet';
    else if (/iPhone|iPad|iPod/.test(ua)) os = 'iPhone / iPad';
    else if (/Mac OS X/.test(ua)) os = 'Mac (macOS)';
    else if (/Windows/.test(ua)) os = 'Windows PC';
    else if (/Linux/.test(ua)) os = 'Linux';

    const ready = gl2 && wasm;
    diagBox.innerHTML =
      '<div class="meta-kv">' +
      '<div><span>Your Device</span><strong>' + os + ' (' + cores + ' CPU threads)</strong></div>' +
      '<div><span>3D Browser Support</span><strong>' + (ready ? 'Ready for Instant 60 FPS Browser Play!' : 'Turn On Browser Hardware Acceleration') + '</strong></div>' +
      '<div><span>Graphics Card</span><strong>' + String(gpu).replace(/[<>&]/g, '') + '</strong></div>' +
      '<div><span>Max Texture Detail</span><strong>' + (maxTex ? maxTex + ' px' : 'Standard') + '</strong></div>' +
      '</div>' +
      '<p style="margin:8px 0 0;color:#beff47;font-weight:700;">' +
      (ready
        ? 'Great news: Your device can launch FusionFall Forever right inside this browser at FusionFall.org with zero download required!'
        : 'Tip: Enable Hardware Acceleration in your browser settings, or install the Windows Desktop Launcher on FusionFall.org.') +
      '</p>';
  }
})();
