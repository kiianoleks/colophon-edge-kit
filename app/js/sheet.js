/* Colophon Edge Kit — placement sheet (SVG) builder.
 * Draws the printer bed at 1:1 (SVG units = mm), the clamp outline, the edge strip and four crosshair
 * registration marks outside the artwork, plus a 10 mm scale bar. All text comes in through `labels`
 * (already translated), so this module has no UI strings of its own.
 * Classic script (window.CEK.sheet) or CommonJS module (Node, for tests).
 */
(function (global) {
  'use strict';

  var geometry = typeof require === 'function' ? require('./geometry.js') : global.CEK.geometry;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function n(v) {
    return String(Math.round(v * 100) / 100);
  }

  function text(x, y, size, str, extra) {
    return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(size) + '" ' + (extra || '') + '>' + esc(str) + '</text>';
  }

  function crosshair(m) {
    var h = m.size / 2;
    return '<g class="registration-mark" stroke="#000" stroke-width="0.25" fill="none">' +
      '<line x1="' + n(m.cx - h) + '" y1="' + n(m.cy) + '" x2="' + n(m.cx + h) + '" y2="' + n(m.cy) + '"/>' +
      '<line x1="' + n(m.cx) + '" y1="' + n(m.cy - h) + '" x2="' + n(m.cx) + '" y2="' + n(m.cy + h) + '"/>' +
      '<circle cx="' + n(m.cx) + '" cy="' + n(m.cy) + '" r="' + n(h * 0.45) + '"/></g>';
  }

  /**
   * o: { printer:{bedWidthMm,bedDepthMm}, placement (from geometry.placeOnBed), bleed, labels:{...}, fits }
   * labels: title, bed, origin, clamp, strip, artwork, scale, offset, orientation, printNote, noFit
   */
  function buildPlacementSvg(o) {
    var bw = o.printer.bedWidthMm, bd = o.printer.bedDepthMm;
    var p = o.placement;
    var L = o.labels;
    var out = [];
    out.push('<?xml version="1.0" encoding="UTF-8"?>');
    out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + n(bw) + 'mm" height="' + n(bd) + 'mm" viewBox="0 0 ' + n(bw) + ' ' + n(bd) + '" font-family="Helvetica, Arial, sans-serif">');
    out.push('<rect x="0" y="0" width="' + n(bw) + '" height="' + n(bd) + '" fill="#fff" stroke="#000" stroke-width="0.5"/>');

    // Ruler ticks every 10 mm along the top and left edges, labelled every 50 mm.
    var ticks = [];
    for (var x = 10; x < bw; x += 10) {
      ticks.push('<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (x % 50 === 0 ? 4 : 2) + '"/>');
      if (x % 50 === 0) ticks.push(text(x + 0.8, 7, 2.6, String(x), 'fill="#555" stroke="none"'));
    }
    for (var y = 10; y < bd; y += 10) {
      ticks.push('<line x1="0" y1="' + y + '" x2="' + (y % 50 === 0 ? 4 : 2) + '" y2="' + y + '"/>');
      if (y % 50 === 0) ticks.push(text(5, y + 0.9, 2.6, String(y), 'fill="#555" stroke="none"'));
    }
    out.push('<g class="ruler" stroke="#777" stroke-width="0.2">' + ticks.join('') + '</g>');

    // Origin marker (0,0), top-left.
    out.push('<g class="origin" stroke="#c0392b" stroke-width="0.6" fill="none"><path d="M0 9 L0 0 L9 0"/><circle cx="0" cy="0" r="1.6"/></g>');

    // Clamp outline (dashed), strip (with bleed), artwork area (without bleed).
    out.push('<rect class="clamp" x="' + n(p.clamp.x) + '" y="' + n(p.clamp.y) + '" width="' + n(p.clamp.w) + '" height="' + n(p.clamp.h) + '" fill="#f3efe6" stroke="#6b5b4a" stroke-width="0.4" stroke-dasharray="3 1.5"/>');
    out.push('<rect class="strip" x="' + n(p.strip.x) + '" y="' + n(p.strip.y) + '" width="' + n(p.strip.w) + '" height="' + n(p.strip.h) + '" fill="#d8e4ee" stroke="#1f4e79" stroke-width="0.4"/>');
    var b = o.bleed || 0;
    if (b > 0) {
      out.push('<rect class="artwork" x="' + n(p.strip.x + b) + '" y="' + n(p.strip.y + b) + '" width="' + n(p.strip.w - 2 * b) + '" height="' + n(p.strip.h - 2 * b) + '" fill="none" stroke="#1f4e79" stroke-width="0.2" stroke-dasharray="1 1"/>');
    }

    // Registration crosshairs, outside the strip.
    geometry.registrationMarks(p.strip, 5, 6).forEach(function (m) { out.push(crosshair(m)); });

    // Labels. Anchor them to the strip so they follow it around the bed.
    var lx = p.clamp.x, ly = p.clamp.y + p.clamp.h + 5;
    var cx = p.strip.x + p.strip.w / 2;
    out.push('<g fill="#000" stroke="none">');
    out.push(text(14, 14, 4.2, L.title, 'font-weight="bold"'));
    out.push(text(14, 20, 3, L.bed));
    out.push(text(14, 25, 3, L.orientation));
    out.push(text(14, 30, 3, L.printNote));
    if (!o.fits) out.push(text(14, 36, 3.4, L.noFit, 'font-weight="bold" fill="#c0392b"'));
    out.push(text(cx, p.strip.y + p.strip.h / 2 + 1.1, 3, L.strip, 'text-anchor="middle" fill="#1f4e79"'));
    out.push(text(lx, ly, 3, L.clamp + ' · ' + L.offset));
    out.push(text(2, bd - 2, 2.6, L.origin, 'fill="#c0392b"'));
    out.push('</g>');

    // 10 mm scale bar, bottom right.
    var sx = bw - 30, sy = bd - 10;
    out.push('<g class="scale-bar" fill="#000" stroke="#000" stroke-width="0.3">' +
      '<rect x="' + n(sx) + '" y="' + n(sy) + '" width="10" height="2" fill="#000"/>' +
      '<rect x="' + n(sx + 5) + '" y="' + n(sy) + '" width="5" height="2" fill="#fff"/>' +
      '<rect x="' + n(sx) + '" y="' + n(sy) + '" width="10" height="2" fill="none"/>' +
      text(sx + 12, sy + 2, 3, L.scale, 'stroke="none"') +
      '</g>');
    out.push('</svg>');
    return out.join('\n');
  }

  var api = { buildPlacementSvg: buildPlacementSvg, esc: esc };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    global.CEK = global.CEK || {};
    global.CEK.sheet = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
