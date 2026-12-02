/* Colophon Edge Kit — pure geometry and layout logic.
 * Works as a classic <script> (window.CEK.geometry) and as a CommonJS module in Node.
 * No DOM access here, so everything in this file is unit-tested with `node --test`.
 */
(function (global) {
  'use strict';

  var MM_PER_INCH = 25.4;
  /** Safety margin added to the standing height of the book (clamp, head clearance). */
  var STANDING_MARGIN_MM = 3;
  var EDGES = ['top', 'fore', 'bottom'];
  var DPI_OPTIONS = [300, 600, 720];
  var LIMITS = {
    height: [100, 300],
    width: [80, 220],
    thickness: [10, 60],
    bleed: [0, 5],
    clampWall: [0, 40],
    offset: [0, 1000],
    bedSize: [50, 1000],
    objectHeight: [10, 500]
  };
  var MAX_CANVAS_SIDE = 16384;
  var MAX_CANVAS_AREA = 120e6;

  function mmToPx(mm, dpi) {
    return Math.round(mm / MM_PER_INCH * dpi);
  }

  function pxToMm(px, dpi) {
    return px / dpi * MM_PER_INCH;
  }

  /** Format millimetres for file names and labels: 152 -> "152", 152.40 -> "152.4". */
  function fmtMm(n) {
    var r = Math.round(n * 10) / 10;
    return String(r);
  }

  /** Length of the edge itself (the long side of the printed strip). */
  function edgeLengthMm(edge, book) {
    return edge === 'fore' ? book.height : book.width;
  }

  /** Height of the book above the bed when this edge faces up. */
  function standingHeightMm(edge, book) {
    return edge === 'fore' ? book.width : book.height;
  }

  /** Strip size in mm. The strip is (edge length + 2*bleed) x (thickness + 2*bleed). */
  function stripSizeMm(edge, book, bleed) {
    var len = edgeLengthMm(edge, book);
    return { len: len, thickness: book.thickness, w: len + 2 * bleed, h: book.thickness + 2 * bleed };
  }

  function stripSizePx(edge, book, bleed, dpi) {
    var s = stripSizeMm(edge, book, bleed);
    return { w: mmToPx(s.w, dpi), h: mmToPx(s.h, dpi) };
  }

  function canvasSizeOk(w, h) {
    return w > 0 && h > 0 && w <= MAX_CANVAS_SIDE && h <= MAX_CANVAS_SIDE && w * h <= MAX_CANVAS_AREA;
  }

  function validatePrinter(p) {
    function ok(v) { return typeof v === 'number' && isFinite(v) && v > 0; }
    return !!p && ok(p.bedWidthMm) && ok(p.bedDepthMm) && ok(p.maxObjectHeightMm);
  }

  /**
   * Does this edge fit the printer by its (published or user-entered) dimensions?
   * Rules: standing height + 3 mm <= max object height; strip length <= longer bed side;
   * strip width (thickness + bleed) <= shorter bed side. Never a compatibility claim.
   */
  function checkFit(edge, book, printer, bleed) {
    var len = edgeLengthMm(edge, book) + 2 * bleed;
    var thick = book.thickness + 2 * bleed;
    var standing = standingHeightMm(edge, book);
    var required = standing + STANDING_MARGIN_MM;
    var bedLong = Math.max(printer.bedWidthMm, printer.bedDepthMm);
    var bedShort = Math.min(printer.bedWidthMm, printer.bedDepthMm);
    var reasons = [];
    if (required > printer.maxObjectHeightMm) {
      reasons.push({ code: 'height', need: required, standing: standing, margin: STANDING_MARGIN_MM, max: printer.maxObjectHeightMm });
    }
    if (len > bedLong) {
      reasons.push({ code: 'length', need: len, max: bedLong });
    }
    if (thick > bedShort) {
      reasons.push({ code: 'thickness', need: thick, max: bedShort });
    }
    return { edge: edge, ok: reasons.length === 0, reasons: reasons, standing: standing, required: required };
  }

  /** Panorama slices for the "one image across three edges" mode: top -> fore -> bottom. */
  function wrapSlices(book) {
    var w = book.width, h = book.height;
    return {
      total: 2 * w + h,
      slices: {
        top: { start: 0, len: w },
        fore: { start: w, len: h },
        bottom: { start: w + h, len: w }
      }
    };
  }

  function isQuarterTurn(rotate) {
    return Math.abs(rotate) % 180 === 90;
  }

  /**
   * Fit an image (iw x ih px, rotated by `rotate` degrees) into a region (mm), "cover" or "contain".
   * Returns the centred rect in region coordinates plus the scale in mm per source pixel.
   */
  function fitInRegion(iw, ih, rotate, regionW, regionH, fit) {
    var rw = isQuarterTurn(rotate) ? ih : iw;
    var rh = isQuarterTurn(rotate) ? iw : ih;
    var sx = regionW / rw;
    var sy = regionH / rh;
    var scale = fit === 'contain' ? Math.min(sx, sy) : Math.max(sx, sy);
    var w = rw * scale;
    var h = rh * scale;
    return { x: (regionW - w) / 2, y: (regionH - h) / 2, w: w, h: h, scale: scale, rotatedW: rw, rotatedH: rh };
  }

  function effectiveDpi(scaleMmPerPx) {
    return MM_PER_INCH / scaleMmPerPx;
  }

  /**
   * Everything the renderer needs for one edge strip.
   * o: { mode: 'wrap'|'separate', edge, book, bleed, dpi, img:{w,h}, rotate, fit }
   * Returns the canvas size, the destination rect of the (rotated) image in canvas px,
   * the size at which to draw the unrotated image, and the effective source resolution.
   */
  function edgeRenderPlan(o) {
    var size = stripSizeMm(o.edge, o.book, o.bleed);
    var ppm = o.dpi / MM_PER_INCH;
    var b = o.bleed;
    var region, windowX;
    if (o.mode === 'wrap') {
      var ws = wrapSlices(o.book);
      region = { w: ws.total + 2 * b, h: o.book.thickness + 2 * b };
      windowX = ws.slices[o.edge].start;
    } else {
      region = { w: size.w, h: size.h };
      windowX = 0;
    }
    var rect = fitInRegion(o.img.w, o.img.h, o.rotate || 0, region.w, region.h, o.fit);
    var dest = { x: (rect.x - windowX) * ppm, y: rect.y * ppm, w: rect.w * ppm, h: rect.h * ppm };
    var quarter = isQuarterTurn(o.rotate || 0);
    return {
      canvas: { w: mmToPx(size.w, o.dpi), h: mmToPx(size.h, o.dpi) },
      dest: dest,
      draw: quarter ? { w: dest.h, h: dest.w } : { w: dest.w, h: dest.h },
      rotate: o.rotate || 0,
      effectiveDpi: effectiveDpi(rect.scale)
    };
  }

  /**
   * Where the strip and the clamp sit on the printer bed.
   * Origin is the bed's top-left corner, X to the right, Y downwards (an assumption: check your printer).
   * The strip lies along X when it fits that way, otherwise it is turned 90 degrees.
   */
  function placeOnBed(printer, stripW, stripH, opts) {
    var bw = printer.bedWidthMm, bd = printer.bedDepthMm;
    var wall = opts && opts.clampWall != null ? opts.clampWall : 0;
    var orientation = 'x';
    var w = stripW, h = stripH;
    if (!(stripW <= bw && stripH <= bd) && stripW <= bd && stripH <= bw) {
      orientation = 'y';
      w = stripH;
      h = stripW;
    }
    var x, y;
    if (!opts || opts.center !== false) {
      x = (bw - w) / 2;
      y = (bd - h) / 2;
    } else {
      x = opts.offsetX;
      y = opts.offsetY;
    }
    var strip = { x: x, y: y, w: w, h: h };
    var clamp = { x: x - wall, y: y - wall, w: w + 2 * wall, h: h + 2 * wall };
    function inside(r) { return r.x >= -1e-9 && r.y >= -1e-9 && r.x + r.w <= bw + 1e-9 && r.y + r.h <= bd + 1e-9; }
    return { orientation: orientation, strip: strip, clamp: clamp, stripFits: inside(strip), clampFits: inside(clamp) };
  }

  /** Four crosshairs diagonally outside a rectangle (outside the artwork). */
  function registrationMarks(rect, gap, size) {
    var xs = [rect.x - gap, rect.x + rect.w + gap];
    var ys = [rect.y - gap, rect.y + rect.h + gap];
    var marks = [];
    for (var i = 0; i < 2; i++) {
      for (var j = 0; j < 2; j++) {
        marks.push({ cx: xs[j], cy: ys[i], size: size });
      }
    }
    return marks;
  }

  var TEST_LINE_WIDTHS_MM = [0.1, 0.15, 0.2, 0.3, 0.4, 0.5];
  var TEST_PATCHES = [
    { id: 'C', color: '#00aeef' },
    { id: 'M', color: '#ec008c' },
    { id: 'Y', color: '#fff200' },
    { id: 'K', color: '#000000' },
    { id: 'K50', color: '#808285' },
    { id: 'M50', color: '#f49ac1' }
  ];

  /**
   * Layout of the ink-bleed test strip in mm. Total size = (length + 2*bleed) x (thickness + 2*bleed).
   * Three rows on the left: CMYK patches, vertical fine lines, horizontal fine lines (0.1-0.5 mm);
   * on the right the word TEST and a solid black bar.
   */
  function testStripLayout(length, thickness, bleed) {
    var W = length + 2 * bleed;
    var H = thickness + 2 * bleed;
    var m = bleed + 1;
    var innerX = m, innerY = m, innerW = W - 2 * m, innerH = H - 2 * m;
    var gap = 0.6;
    var rowH = (innerH - 2 * gap) / 3;
    var leftW = Math.min(TEST_LINE_WIDTHS_MM.length * 8, innerW * 0.55);
    var cell = leftW / TEST_LINE_WIDTHS_MM.length;
    var patches = TEST_PATCHES.map(function (p, i) {
      return { id: p.id, color: p.color, x: innerX + i * cell, y: innerY, w: cell - gap, h: rowH };
    });
    var vLines = TEST_LINE_WIDTHS_MM.map(function (lw, i) {
      return { lineWidth: lw, x: innerX + i * cell, y: innerY + rowH + gap, w: cell - gap, h: rowH, count: 5, pitch: 2 * lw, orientation: 'v' };
    });
    var hLines = TEST_LINE_WIDTHS_MM.map(function (lw, i) {
      var n = Math.max(2, Math.min(5, Math.floor((rowH / lw + 1) / 2)));
      return { lineWidth: lw, x: innerX + i * cell, y: innerY + 2 * (rowH + gap), w: cell - gap, h: rowH, count: n, pitch: 2 * lw, orientation: 'h' };
    });
    var rx = innerX + leftW + 3;
    var rw = innerW - leftW - 3;
    var textH = rowH * 2 + gap;
    var text = { x: rx + rw / 2, y: innerY + textH / 2, size: Math.min(textH * 0.85, rw / 3) };
    var bar = { x: rx, y: innerY + 2 * (rowH + gap), w: rw, h: rowH };
    return {
      width: W, height: H, patches: patches, lines: vLines.concat(hLines), text: text, bar: bar,
      lineWidthsMm: TEST_LINE_WIDTHS_MM.slice()
    };
  }

  /** edge-fore_152x25mm_600dpi.png */
  function fileName(kind, lengthMm, widthMm, dpi, ext, edge) {
    var base = kind === 'edge' ? 'edge-' + edge : kind === 'placement' ? 'placement-' + edge : 'test-strip';
    var dims = fmtMm(lengthMm) + 'x' + fmtMm(widthMm) + 'mm';
    return base + '_' + dims + (dpi ? '_' + dpi + 'dpi' : '') + '.' + ext;
  }

  var api = {
    MM_PER_INCH: MM_PER_INCH,
    STANDING_MARGIN_MM: STANDING_MARGIN_MM,
    EDGES: EDGES,
    DPI_OPTIONS: DPI_OPTIONS,
    LIMITS: LIMITS,
    mmToPx: mmToPx,
    pxToMm: pxToMm,
    fmtMm: fmtMm,
    edgeLengthMm: edgeLengthMm,
    standingHeightMm: standingHeightMm,
    stripSizeMm: stripSizeMm,
    stripSizePx: stripSizePx,
    canvasSizeOk: canvasSizeOk,
    validatePrinter: validatePrinter,
    checkFit: checkFit,
    wrapSlices: wrapSlices,
    fitInRegion: fitInRegion,
    effectiveDpi: effectiveDpi,
    edgeRenderPlan: edgeRenderPlan,
    placeOnBed: placeOnBed,
    registrationMarks: registrationMarks,
    testStripLayout: testStripLayout,
    fileName: fileName
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    global.CEK = global.CEK || {};
    global.CEK.geometry = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
