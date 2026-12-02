/* Colophon Edge Kit — Edge Prep: UI glue. Classic script, no network, no storage except the language choice. */
(function () {
  'use strict';

  var CEK = window.CEK;
  var G = CEK.geometry;
  var P = CEK.printers;
  var SHEET = CEK.sheet;
  var R = CEK.render;
  var I = CEK.i18n;

  var EDGES = G.EDGES;
  var EDGE_KEY = { top: 'edge.top', fore: 'edge.fore', bottom: 'edge.bottom' };
  var FIT_KEY = { height: 'fit.no_height', length: 'fit.no_length', thickness: 'fit.no_thickness' };
  var ORIENT_KEY = { x: 'sheet.along_x', y: 'sheet.along_y' };
  var STORAGE_KEY = 'cek-edge-prep-lang';
  var PREVIEW_DPI = 80;
  var ROTATIONS = [0, 90, 180, 270];

  var i18n = I.createI18n(CEK.dicts, 'en');
  function t(key, params) { return i18n.t(key, params); }
  function $(id) { return document.getElementById(id); }
  var fmt = G.fmtMm;
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function edgeCap(edge) { return cap(t(EDGE_KEY[edge])); }

  var state = {
    images: { wrap: null, top: null, fore: null, bottom: null },
    fileErrors: {},
    samples: {},
    last: { height: 229, width: 152, thickness: 25, bleed: 1, offsetX: 20, offsetY: 20, clampWall: 22, bedW: 330, bedD: 420, maxH: 100 },
    view: { rx: -28, ry: -52 },
    updateTimer: null
  };

  /* ---------- small DOM helpers ---------- */

  function el(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') e.className = props[k];
      else if (k === 'text') e.textContent = props[k];
      else e.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode etc.: ignore */ }
  }

  /* ---------- translation of static markup ---------- */

  function translate(root) {
    var scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    scope.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    scope.querySelectorAll('[data-i18n-title]').forEach(function (n) { n.setAttribute('title', t(n.getAttribute('data-i18n-title'))); });
  }

  function chooseInitialLang() {
    var q = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (err) { q = null; }
    var fromQuery = I.normalizeLang(q);
    if (fromQuery) return fromQuery;
    var stored = I.normalizeLang(safeGet(STORAGE_KEY));
    if (stored) return stored;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language;
    return I.normalizeLang(nav) || 'en';
  }

  function buildLangButtons() {
    var box = $('lang');
    box.textContent = '';
    I.LANGS.forEach(function (l) {
      var b = el('button', { type: 'button', 'data-lang': l.code, lang: l.htmlLang, text: l.label });
      b.addEventListener('click', function () { setLang(l.code, true); });
      box.appendChild(b);
    });
  }

  function setLang(code, persist) {
    i18n.setLang(code);
    var meta = I.LANGS.filter(function (l) { return l.code === code; })[0];
    document.documentElement.lang = meta ? meta.htmlLang : 'en';
    document.title = t('app.title');
    if (persist) safeSet(STORAGE_KEY, code);
    document.querySelectorAll('#lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });
    buildSelects();
    translate();
    updateNow();
  }

  /* ---------- inputs ---------- */

  function readNumber(id, range, labelKey, lastKey) {
    var input = $(id);
    var v = parseFloat(input.value);
    var ok = isFinite(v) && v >= range[0] && v <= range[1];
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    var err = $(id + '-err');
    if (err) err.textContent = ok ? '' : t('err.range', { label: t(labelKey), min: range[0], max: range[1] });
    if (ok) state.last[lastKey] = v;
    return state.last[lastKey];
  }

  function buildSelects() {
    var printerSel = $('printer');
    var keep = printerSel.value || P.DEFAULT_ID;
    printerSel.textContent = '';
    P.list.forEach(function (p) {
      printerSel.appendChild(el('option', { value: p.id, text: p.nameKey ? t(p.nameKey) : p.name }));
    });
    printerSel.value = keep;

    var dpiSel = $('dpi');
    var keepDpi = dpiSel.value || '600';
    dpiSel.textContent = '';
    G.DPI_OPTIONS.forEach(function (d) {
      dpiSel.appendChild(el('option', { value: String(d), text: t('unit.dpi', { value: d }) }));
    });
    dpiSel.value = keepDpi;

    var fitSel = $('fit');
    var keepFit = fitSel.value || 'cover';
    fitSel.textContent = '';
    fitSel.appendChild(el('option', { value: 'cover', text: t('art.fit.cover') }));
    fitSel.appendChild(el('option', { value: 'contain', text: t('art.fit.contain') }));
    fitSel.value = keepFit;
  }

  function rotationSelect(id) {
    var sel = el('select', { id: id });
    ROTATIONS.forEach(function (r) { sel.appendChild(el('option', { value: String(r), text: r + '°' })); });
    return sel;
  }

  function buildEdgeArtRows() {
    var host = $('edgeArt');
    host.textContent = '';
    EDGES.forEach(function (edge) {
      var row = el('div', { class: 'edge-row', 'data-edge': edge });
      var h = el('h3');
      h.setAttribute('data-i18n', EDGE_KEY[edge]);
      row.appendChild(h);

      var sepOnly = el('div', { class: 'sep-only' });
      var fileLabel = el('label', { class: 'field' });
      var span = el('span');
      span.setAttribute('data-edge-label', edge);
      fileLabel.appendChild(span);
      var file = el('input', { type: 'file', id: 'file-' + edge, accept: 'image/png,image/jpeg' });
      file.addEventListener('change', function () { onFile(edge, file); });
      fileLabel.appendChild(file);
      fileLabel.appendChild(el('small', { class: 'info', id: 'info-' + edge }));
      sepOnly.appendChild(fileLabel);
      var rotLabel = el('label', { class: 'field inline' });
      var rs = el('span');
      rs.setAttribute('data-i18n', 'art.rotate');
      rotLabel.appendChild(rs);
      var rotSel = rotationSelect('rotate-' + edge);
      rotLabel.appendChild(rotSel);
      sepOnly.appendChild(rotLabel);
      row.appendChild(sepOnly);

      var flips = el('div', { class: 'checks' });
      ['H', 'V'].forEach(function (axis) {
        var lab = el('label', { class: 'check' });
        var cb = el('input', { type: 'checkbox', id: 'flip' + axis + '-' + edge });
        var sp = el('span');
        sp.setAttribute('data-i18n', axis === 'H' ? 'art.flipH' : 'art.flipV');
        lab.appendChild(cb);
        lab.appendChild(sp);
        flips.appendChild(lab);
      });
      row.appendChild(flips);
      host.appendChild(row);
    });
  }

  function onFile(key, input) {
    var f = input.files && input.files[0];
    delete state.fileErrors[key];
    if (state.images[key] && state.images[key].url) URL.revokeObjectURL(state.images[key].url);
    state.images[key] = null;
    if (!f) { scheduleUpdate(); return; }
    if (f.type !== 'image/png' && f.type !== 'image/jpeg') {
      state.fileErrors[key] = f.name;
      scheduleUpdate();
      return;
    }
    R.loadImageFile(f).then(function (img) {
      state.images[key] = img;
      scheduleUpdate();
    }).catch(function () {
      state.fileErrors[key] = f.name;
      scheduleUpdate();
    });
  }

  function readSettings() {
    var L = G.LIMITS;
    var s = {};
    s.book = {
      height: readNumber('height', L.height, 'field.height', 'height'),
      width: readNumber('width', L.width, 'field.width', 'width'),
      thickness: readNumber('thickness', L.thickness, 'field.thickness', 'thickness')
    };
    s.bleed = readNumber('bleed', L.bleed, 'field.bleed', 'bleed');
    s.dpi = parseInt($('dpi').value, 10) || 600;
    s.edges = EDGES.filter(function (e) { return $('edge-' + e).checked; });
    var base = P.byId($('printer').value) || P.byId(P.DEFAULT_ID);
    s.printer = base;
    if (base.id === 'custom') {
      s.printer = {
        id: 'custom', name: t('printer.custom'),
        bedWidthMm: readNumber('bedW', L.bedSize, 'field.bedWidth', 'bedW'),
        bedDepthMm: readNumber('bedD', L.bedSize, 'field.bedDepth', 'bedD'),
        maxObjectHeightMm: readNumber('maxH', L.objectHeight, 'field.maxHeight', 'maxH'),
        status: base.status, statusKey: base.statusKey, note: base.note, noteKey: base.noteKey
      };
    }
    s.center = $('center').checked;
    s.offsetX = readNumber('offsetX', L.offset, 'field.offsetX', 'offsetX');
    s.offsetY = readNumber('offsetY', L.offset, 'field.offsetY', 'offsetY');
    s.clampWall = readNumber('clampWall', L.clampWall, 'field.clampWall', 'clampWall');
    s.mode = document.querySelector('input[name="mode"]:checked').value;
    s.fit = $('fit').value;
    s.rotateWrap = parseInt($('rotate-wrap').value, 10) || 0;
    s.per = {};
    EDGES.forEach(function (e) {
      s.per[e] = {
        flipH: $('flipH-' + e).checked,
        flipV: $('flipV-' + e).checked,
        rotate: parseInt($('rotate-' + e).value, 10) || 0
      };
    });
    return s;
  }

  /* ---------- artwork sources ---------- */

  function sample(variant) {
    if (!state.samples[variant]) state.samples[variant] = R.makeSample(variant);
    return state.samples[variant];
  }

  function sourceFor(edge, s) {
    if (s.mode === 'wrap') return state.images.wrap || sample(0);
    return state.images[edge] || sample(EDGES.indexOf(edge));
  }

  function rotateFor(edge, s) {
    return s.mode === 'wrap' ? s.rotateWrap : s.per[edge].rotate;
  }

  function renderOpts(edge, s, dpi, bleed) {
    return {
      edge: edge, mode: s.mode, book: s.book, bleed: bleed, dpi: dpi,
      source: sourceFor(edge, s), fit: s.fit, rotate: rotateFor(edge, s),
      flipH: s.per[edge].flipH, flipV: s.per[edge].flipV
    };
  }

  function usingSample(s) {
    if (s.mode === 'wrap') return !state.images.wrap;
    return s.edges.some(function (e) { return !state.images[e]; });
  }

  /* ---------- UI sections ---------- */

  function updateModeUI(s) {
    document.body.setAttribute('data-mode', s.mode);
    $('offsetX').disabled = s.center;
    $('offsetY').disabled = s.center;
    document.querySelectorAll('[data-edge-label]').forEach(function (n) {
      n.textContent = t('art.upload_edge', { edge: t(EDGE_KEY[n.getAttribute('data-edge-label')]) });
    });
    var keys = ['wrap'].concat(EDGES);
    keys.forEach(function (k) {
      var info = $('info-' + k);
      if (!info) return;
      var im = state.images[k];
      if (state.fileErrors[k]) {
        info.textContent = t('art.load_error', { name: state.fileErrors[k] });
        info.className = 'info bad';
      } else if (im) {
        info.textContent = t('art.file_loaded', { name: im.name, w: im.w, h: im.h });
        info.className = 'info';
      } else {
        info.textContent = '';
        info.className = 'info';
      }
    });
    $('sampleNote').textContent = usingSample(s) ? t('art.sample_in_use') : '';
  }

  function updatePrinterUI(s) {
    var p = s.printer;
    $('printerCustom').hidden = p.id !== 'custom';
    $('printerSpecs').textContent = t('printer.specs', { w: fmt(p.bedWidthMm), d: fmt(p.bedDepthMm), h: fmt(p.maxObjectHeightMm) });
    $('printerStatus').textContent = t('printer.status_line', { status: t(p.statusKey) });
    $('printerNote').textContent = t(p.noteKey);
  }

  function fitMessage(r, edgeName) {
    if (r.ok) return t('fit.ok', { edge: edgeName });
    var parts = r.reasons.map(function (x) {
      return t(FIT_KEY[x.code], { need: fmt(x.need), max: fmt(x.max), standing: fmt(x.standing || 0), margin: fmt(x.margin || 0) });
    });
    return t('fit.no', { edge: edgeName, reasons: parts.join('; ') });
  }

  function updateFit(s) {
    var ul = $('fitList');
    ul.textContent = '';
    if (!s.edges.length) {
      ul.appendChild(el('li', { class: 'muted', text: t('fit.none_selected') }));
      return {};
    }
    var results = {};
    s.edges.forEach(function (e) {
      var r = G.checkFit(e, s.book, s.printer, s.bleed);
      results[e] = r;
      var li = el('li', { class: r.ok ? 'ok' : 'bad' });
      li.appendChild(el('span', { class: 'badge', text: t(r.ok ? 'fit.badge_ok' : 'fit.badge_no') }));
      li.appendChild(el('span', { text: fitMessage(r, edgeCap(e)) }));
      ul.appendChild(li);
    });
    return results;
  }

  function sheetSvg(edge, s, size) {
    var placement = G.placeOnBed(s.printer, size.w, size.h, {
      center: s.center, offsetX: s.offsetX, offsetY: s.offsetY, clampWall: s.clampWall
    });
    var labels = {
      title: t('sheet.title', { edge: edgeCap(edge) }),
      bed: t('sheet.bed', { name: s.printer.nameKey ? t(s.printer.nameKey) : s.printer.name, w: fmt(s.printer.bedWidthMm), d: fmt(s.printer.bedDepthMm) }),
      origin: t('sheet.origin'),
      clamp: t('sheet.clamp', { wall: fmt(s.clampWall) }),
      strip: t('sheet.strip', { w: fmt(size.w), h: fmt(size.h) }),
      scale: t('sheet.scale'),
      offset: t('sheet.offset', { x: fmt(placement.strip.x), y: fmt(placement.strip.y) }),
      orientation: t(ORIENT_KEY[placement.orientation]),
      printNote: t('sheet.print_note'),
      noFit: t('sheet.no_fit')
    };
    var fits = placement.stripFits && placement.clampFits;
    return SHEET.buildPlacementSvg({ printer: s.printer, placement: placement, bleed: s.bleed, labels: labels, fits: fits });
  }

  function setStatus(msg) { $('status').textContent = msg || ''; }

  function downloadEdge(edge, s, name) {
    var px = G.stripSizePx(edge, s.book, s.bleed, s.dpi);
    if (!G.canvasSizeOk(px.w, px.h)) { setStatus(t('out.too_large', { w: px.w, h: px.h })); return; }
    setStatus(t('out.preparing', { name: name }));
    setTimeout(function () {
      try {
        var out = R.renderEdge(renderOpts(edge, s, s.dpi, s.bleed));
        R.canvasToPngBlob(out.canvas, s.dpi).then(function (blob) {
          R.download(blob, name);
          setStatus(t('out.done', { name: name }));
        }).catch(function () { setStatus(t('out.error')); });
      } catch (err) {
        setStatus(t('out.error'));
      }
    }, 20);
  }

  function downloadText(text, name, type) {
    R.download(new Blob([text], { type: type }), name);
    setStatus(t('out.done', { name: name }));
  }

  function updateOutputs(s, fits) {
    var host = $('outRows');
    host.textContent = '';
    s.edges.forEach(function (edge, idx) {
      var size = G.stripSizeMm(edge, s.book, s.bleed);
      var px = G.stripSizePx(edge, s.book, s.bleed, s.dpi);
      var name = G.fileName('edge', size.len, size.thickness, s.dpi, 'png', edge);
      var sheetName = G.fileName('placement', size.len, size.thickness, 0, 'svg', edge);
      var row = el('div', { class: 'out-row' });
      row.appendChild(el('h3', { text: edgeCap(edge) }));
      row.appendChild(el('p', { class: 'muted', text: t('out.size', { w: fmt(size.w), h: fmt(size.h), pw: px.w, ph: px.h, dpi: s.dpi }) }));
      row.appendChild(el('code', { text: name }));

      if (fits[edge] && !fits[edge].ok) row.appendChild(el('p', { class: 'warn', text: t('out.nofit_note') }));
      var tooBig = !G.canvasSizeOk(px.w, px.h);
      if (tooBig) row.appendChild(el('p', { class: 'warn', text: t('out.too_large', { w: px.w, h: px.h }) }));
      var src = sourceFor(edge, s);
      var plan = G.edgeRenderPlan({ mode: s.mode, edge: edge, book: s.book, bleed: s.bleed, dpi: s.dpi, img: { w: src.w, h: src.h }, rotate: rotateFor(edge, s), fit: s.fit });
      if (!src.sample && plan.effectiveDpi < s.dpi * 0.5) {
        row.appendChild(el('p', { class: 'warn', text: t('art.low_res', { edge: edgeCap(edge), eff: Math.round(plan.effectiveDpi), dpi: s.dpi }) }));
      }

      var btns = el('div', { class: 'btns' });
      var b1 = el('button', { type: 'button', class: 'primary', text: t('out.png') });
      if (tooBig) b1.disabled = true;
      b1.addEventListener('click', function () { downloadEdge(edge, s, name); });
      var svg = sheetSvg(edge, s, size);
      var b2 = el('button', { type: 'button', text: t('out.placement') });
      b2.addEventListener('click', function () { downloadText(svg, sheetName, 'image/svg+xml'); });
      btns.appendChild(b1);
      btns.appendChild(b2);
      row.appendChild(btns);

      var det = el('details', idx === 0 ? { open: '' } : {});
      det.appendChild(el('summary', { text: t('out.placement_show') }));
      det.appendChild(el('img', { class: 'sheet-img', alt: t('out.placement_alt', { edge: t(EDGE_KEY[edge]) }), src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) }));
      row.appendChild(det);
      host.appendChild(row);
    });
    if (!s.edges.length) host.appendChild(el('p', { class: 'muted', text: t('fit.none_selected') }));

    // Test strip.
    var length = Math.min(100, s.book.width);
    var tName = G.fileName('test', length, s.book.thickness, s.dpi, 'png');
    $('testName').textContent = tName;
    $('testSize').textContent = t('out.test.size', { w: fmt(length + 2 * s.bleed), h: fmt(s.book.thickness + 2 * s.bleed) });
    var tpx = G.stripSizePx('top', { width: length, height: length, thickness: s.book.thickness }, s.bleed, s.dpi);
    var btn = $('testBtn');
    btn.onclick = function () {
      if (!G.canvasSizeOk(tpx.w, tpx.h)) { setStatus(t('out.too_large', { w: tpx.w, h: tpx.h })); return; }
      setStatus(t('out.preparing', { name: tName }));
      setTimeout(function () {
        try {
          var out = R.renderTestStrip({ length: length, thickness: s.book.thickness, bleed: s.bleed, dpi: s.dpi });
          R.canvasToPngBlob(out.canvas, s.dpi).then(function (blob) {
            R.download(blob, tName);
            setStatus(t('out.done', { name: tName }));
          }).catch(function () { setStatus(t('out.error')); });
        } catch (err) { setStatus(t('out.error')); }
      }, 20);
    };
    var holder = $('testPreview');
    holder.textContent = '';
    var tp = R.renderTestStrip({ length: length, thickness: s.book.thickness, bleed: s.bleed, dpi: 150 });
    tp.canvas.setAttribute('role', 'img');
    tp.canvas.setAttribute('aria-label', t('out.test.alt'));
    holder.appendChild(tp.canvas);
  }

  /* ---------- 3D preview ---------- */

  function updatePreview(s) {
    var k = 215 / Math.max(s.book.height, s.book.width);
    var book = $('book');
    book.style.setProperty('--w', (s.book.width * k).toFixed(1) + 'px');
    book.style.setProperty('--h', (s.book.height * k).toFixed(1) + 'px');
    book.style.setProperty('--t', (s.book.thickness * k).toFixed(1) + 'px');
    EDGES.forEach(function (edge) {
      var face = $('face-' + edge);
      if (s.edges.indexOf(edge) < 0) {
        face.style.backgroundImage = '';
        face.classList.remove('art');
        return;
      }
      var out = R.renderEdge(renderOpts(edge, s, PREVIEW_DPI, 0));
      var oriented = R.orientForFace(out.canvas, edge);
      face.style.backgroundImage = 'url(' + oriented.toDataURL('image/png') + ')';
      face.classList.add('art');
    });
  }

  function applyView() {
    $('book').style.transform = 'rotateX(' + state.view.rx + 'deg) rotateY(' + state.view.ry + 'deg)';
  }

  function setView(rx, ry) {
    state.view.rx = Math.max(-90, Math.min(90, rx));
    state.view.ry = ry;
    applyView();
  }

  function bindPreview() {
    var stage = $('stage');
    var drag = null;
    stage.addEventListener('pointerdown', function (e) {
      drag = { x: e.clientX, y: e.clientY };
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return;
      setView(state.view.rx - (e.clientY - drag.y) * 0.5, state.view.ry + (e.clientX - drag.x) * 0.5);
      drag = { x: e.clientX, y: e.clientY };
    });
    function end() { drag = null; }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('keydown', function (e) {
      var step = 10;
      if (e.key === 'ArrowLeft') setView(state.view.rx, state.view.ry - step);
      else if (e.key === 'ArrowRight') setView(state.view.rx, state.view.ry + step);
      else if (e.key === 'ArrowUp') setView(state.view.rx - step, state.view.ry);
      else if (e.key === 'ArrowDown') setView(state.view.rx + step, state.view.ry);
      else return;
      e.preventDefault();
    });
    var actions = {
      left: function () { setView(state.view.rx, state.view.ry - 30); },
      right: function () { setView(state.view.rx, state.view.ry + 30); },
      up: function () { setView(state.view.rx - 30, state.view.ry); },
      down: function () { setView(state.view.rx + 30, state.view.ry); },
      top: function () { setView(-80, -10); },
      fore: function () { setView(-8, -80); },
      bottom: function () { setView(80, -10); },
      reset: function () { setView(-28, -52); }
    };
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { actions[b.getAttribute('data-view')](); });
    });
    applyView();
    var wanted = null;
    try { wanted = new URLSearchParams(window.location.search).get('view'); } catch (err) { wanted = null; }
    if (wanted && actions[wanted]) actions[wanted]();
  }

  /* ---------- update loop ---------- */

  function updateNow() {
    state.updateTimer = null;
    var s = readSettings();
    updateModeUI(s);
    updatePrinterUI(s);
    var fits = updateFit(s);
    updateOutputs(s, fits);
    updatePreview(s);
  }

  function scheduleUpdate() {
    if (state.updateTimer) clearTimeout(state.updateTimer);
    state.updateTimer = setTimeout(updateNow, 80);
  }

  function setupInputs() {
    var L = G.LIMITS;
    var defs = [
      ['height', L.height, '0.1'], ['width', L.width, '0.1'], ['thickness', L.thickness, '0.1'],
      ['bleed', L.bleed, '0.1'], ['offsetX', L.offset, '0.5'], ['offsetY', L.offset, '0.5'], ['clampWall', L.clampWall, '0.5'],
      ['bedW', L.bedSize, '1'], ['bedD', L.bedSize, '1'], ['maxH', L.objectHeight, '1']
    ];
    defs.forEach(function (d) {
      var i = $(d[0]);
      i.min = d[1][0];
      i.max = d[1][1];
      i.step = d[2];
    });
    var defaults = { height: 152, width: 102, thickness: 25, bleed: 1, offsetX: 20, offsetY: 20, clampWall: 12, bedW: 330, bedD: 420, maxH: 100 };
    Object.keys(defaults).forEach(function (k) { $(k).value = defaults[k]; });
    $('printer').value = P.DEFAULT_ID;

    var wrapFile = $('file-wrap');
    wrapFile.addEventListener('change', function () { onFile('wrap', wrapFile); });

    document.querySelectorAll('input, select').forEach(function (n) {
      if (n.type === 'file') return;
      n.addEventListener('input', scheduleUpdate);
      n.addEventListener('change', scheduleUpdate);
    });
  }

  function init() {
    buildLangButtons();
    $('rotate-wrap').textContent = '';
    ROTATIONS.forEach(function (r) { $('rotate-wrap').appendChild(el('option', { value: String(r), text: r + '°' })); });
    buildEdgeArtRows();
    buildSelects();
    setupInputs();
    bindPreview();
    setLang(chooseInitialLang(), false);
  }

  init();
})();
