/* Colophon Edge Kit — canvas rendering (browser only). All maths comes from geometry.js.
 * Classic script: window.CEK.render.
 */
(function (global) {
  'use strict';

  var G = global.CEK.geometry;
  var PNG = global.CEK.png;

  /** Load a user image file into an <img>. Resolves { img, w, h, name }. Nothing leaves the browser. */
  function loadImageFile(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        resolve({ img: img, w: img.naturalWidth, h: img.naturalHeight, name: file.name, url: url });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('image-load'));
      };
      img.src = url;
    });
  }

  /**
   * Built-in sample artwork (deterministic, no randomness) so the app is usable without an upload.
   * `variant` shifts the palette so the three edges differ in "separate" mode.
   */
  function makeSample(variant) {
    var w = 4096, h = 512;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var x = c.getContext('2d');
    var palettes = [
      ['#1d3557', '#457b9d', '#a8dadc', '#e63946', '#f1faee'],
      ['#3d2c8d', '#916bbf', '#c996cc', '#ffd166', '#fff3e0'],
      ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']
    ];
    var pal = palettes[variant % palettes.length];
    var bg = x.createLinearGradient(0, 0, w, 0);
    pal.forEach(function (col, i) { bg.addColorStop(i / (pal.length - 1), col); });
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
    for (var i = 0; i < 22; i++) {
      x.beginPath();
      var phase = i * 0.7 + variant;
      var amp = 30 + (i % 5) * 14;
      var base = (i + 0.5) * h / 22;
      for (var px = 0; px <= w; px += 16) {
        var py = base + Math.sin(px / (160 + i * 11) + phase) * amp + Math.sin(px / 53 + i) * 6;
        if (px === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
      x.strokeStyle = pal[i % pal.length];
      x.globalAlpha = 0.55;
      x.lineWidth = 10 + (i % 4) * 6;
      x.stroke();
    }
    x.globalAlpha = 1;
    x.strokeStyle = 'rgba(255,255,255,0.7)';
    x.lineWidth = 3;
    for (var j = 1; j < 8; j++) {
      x.beginPath();
      x.moveTo(j * w / 8, 0);
      x.lineTo(j * w / 8, h);
      x.stroke();
    }
    return { img: c, w: w, h: h, name: null, sample: true };
  }

  /**
   * Render one edge strip at full resolution.
   * o: { edge, mode, book, bleed, dpi, source:{img,w,h}, fit, rotate, flipH, flipV }
   */
  function renderEdge(o) {
    var plan = G.edgeRenderPlan({
      mode: o.mode, edge: o.edge, book: o.book, bleed: o.bleed, dpi: o.dpi,
      img: { w: o.source.w, h: o.source.h }, rotate: o.rotate, fit: o.fit
    });
    var c = document.createElement('canvas');
    c.width = plan.canvas.w;
    c.height = plan.canvas.h;
    var ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.save();
    if (o.flipH) { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
    if (o.flipV) { ctx.translate(0, c.height); ctx.scale(1, -1); }
    ctx.translate(plan.dest.x + plan.dest.w / 2, plan.dest.y + plan.dest.h / 2);
    ctx.rotate(plan.rotate * Math.PI / 180);
    ctx.drawImage(o.source.img, -plan.draw.w / 2, -plan.draw.h / 2, plan.draw.w, plan.draw.h);
    ctx.restore(); // anything outside the strip is clipped by the canvas itself
    return { canvas: c, plan: plan };
  }

  /** Ink-bleed test strip on an opaque white background. o: { length, thickness, bleed, dpi } */
  function renderTestStrip(o) {
    var lay = G.testStripLayout(o.length, o.thickness, o.bleed);
    var ppm = o.dpi / G.MM_PER_INCH;
    var c = document.createElement('canvas');
    c.width = G.mmToPx(lay.width, o.dpi);
    c.height = G.mmToPx(lay.height, o.dpi);
    var x = c.getContext('2d');
    x.fillStyle = '#ffffff';
    x.fillRect(0, 0, c.width, c.height);
    function rect(r) {
      var x0 = Math.round(r.x * ppm), y0 = Math.round(r.y * ppm);
      return [x0, y0, Math.max(1, Math.round((r.x + r.w) * ppm) - x0), Math.max(1, Math.round((r.y + r.h) * ppm) - y0)];
    }
    lay.patches.forEach(function (p) {
      x.fillStyle = p.color;
      x.fillRect.apply(x, rect(p));
    });
    x.fillStyle = '#000000';
    lay.lines.forEach(function (g) {
      var lwPx = Math.max(1, Math.round(g.lineWidth * ppm));
      var pitchPx = Math.max(lwPx * 2, Math.round(g.pitch * ppm));
      var gx = Math.round(g.x * ppm), gy = Math.round(g.y * ppm);
      var gw = Math.round(g.w * ppm), gh = Math.round(g.h * ppm);
      for (var i = 0; i < g.count; i++) {
        if (g.orientation === 'v') {
          x.fillRect(gx + i * pitchPx, gy, lwPx, gh);
        } else {
          x.fillRect(gx, gy + i * pitchPx, gw, lwPx);
        }
      }
    });
    x.fillRect.apply(x, rect(lay.bar));
    var sizePx = Math.max(8, Math.round(lay.text.size * ppm));
    x.font = 'bold ' + sizePx + 'px Georgia, "Times New Roman", serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('TEST', lay.text.x * ppm, lay.text.y * ppm);
    return { canvas: c, layout: lay };
  }

  /** Re-orient a strip canvas for its face of the 3D book (see the face notes in main.js). */
  function orientForFace(src, edge) {
    var c = document.createElement('canvas');
    var x;
    if (edge === 'fore') {
      c.width = src.height;
      c.height = src.width;
      x = c.getContext('2d');
      x.setTransform(0, 1, 1, 0, 0, 0); // transpose: strip length runs top -> bottom
    } else {
      c.width = src.width;
      c.height = src.height;
      x = c.getContext('2d');
      if (edge === 'top') { x.translate(0, c.height); x.scale(1, -1); }
      else { x.translate(c.width, 0); x.scale(-1, 1); }
    }
    x.drawImage(src, 0, 0);
    return c;
  }

  /** Canvas -> PNG Blob with a pHYs chunk (pixels per metre) matching `dpi`. */
  function canvasToPngBlob(canvas, dpi) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (!blob) { reject(new Error('toBlob')); return; }
        blob.arrayBuffer().then(function (buf) {
          var bytes = PNG.setPhys(new Uint8Array(buf), dpi);
          resolve(new Blob([bytes], { type: 'image/png' }));
        }).catch(reject);
      }, 'image/png');
    });
  }

  function download(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  global.CEK.render = {
    loadImageFile: loadImageFile,
    makeSample: makeSample,
    renderEdge: renderEdge,
    renderTestStrip: renderTestStrip,
    orientForFace: orientForFace,
    canvasToPngBlob: canvasToPngBlob,
    download: download
  };
})(window);
