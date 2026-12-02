/* Colophon Edge Kit — PNG helpers: CRC-32 and a manual pHYs chunk writer.
 * Canvas.toBlob() produces PNGs without DPI metadata; setPhys() inserts it.
 * Classic script (window.CEK.png) or CommonJS module (Node, for tests).
 */
(function (global) {
  'use strict';

  var SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
  var crcTable = null;

  function getCrcTable() {
    if (crcTable) return crcTable;
    crcTable = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      crcTable[n] = c >>> 0;
    }
    return crcTable;
  }

  /** CRC-32 (IEEE) of bytes[start, end). Returns an unsigned 32-bit integer. */
  function crc32(bytes, start, end) {
    var table = getCrcTable();
    var s = start || 0;
    var e = end == null ? bytes.length : end;
    var c = 0xFFFFFFFF;
    for (var i = s; i < e; i++) {
      c = table[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function writeU32(buf, offset, value) {
    buf[offset] = (value >>> 24) & 0xFF;
    buf[offset + 1] = (value >>> 16) & 0xFF;
    buf[offset + 2] = (value >>> 8) & 0xFF;
    buf[offset + 3] = value & 0xFF;
  }

  function readU32(buf, offset) {
    return ((buf[offset] * 16777216) + (buf[offset + 1] << 16) + (buf[offset + 2] << 8) + buf[offset + 3]) >>> 0;
  }

  /** Build a complete PNG chunk: length, type, data, CRC (CRC covers type + data). */
  function buildChunk(type, data) {
    var out = new Uint8Array(12 + data.length);
    writeU32(out, 0, data.length);
    for (var i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    writeU32(out, 8 + data.length, crc32(out, 4, 8 + data.length));
    return out;
  }

  /** Pixels per metre for a DPI value (1 inch = 0.0254 m). */
  function dpiToPixelsPerMetre(dpi) {
    return Math.round(dpi / 0.0254);
  }

  /** The pHYs chunk: X ppu, Y ppu (4 bytes each), unit = 1 (metre). */
  function physChunk(dpi) {
    var data = new Uint8Array(9);
    var ppm = dpiToPixelsPerMetre(dpi);
    writeU32(data, 0, ppm);
    writeU32(data, 4, ppm);
    data[8] = 1;
    return buildChunk('pHYs', data);
  }

  function checkSignature(bytes) {
    if (bytes.length < 8) throw new Error('Not a PNG: too short');
    for (var i = 0; i < 8; i++) {
      if (bytes[i] !== SIGNATURE[i]) throw new Error('Not a PNG: bad signature');
    }
  }

  /** List chunks: [{type, start, end, length}] where [start, end) covers length+type+data+crc. */
  function parseChunks(bytes) {
    checkSignature(bytes);
    var chunks = [];
    var pos = 8;
    while (pos + 12 <= bytes.length) {
      var len = readU32(bytes, pos);
      var type = String.fromCharCode(bytes[pos + 4], bytes[pos + 5], bytes[pos + 6], bytes[pos + 7]);
      var end = pos + 12 + len;
      if (end > bytes.length) throw new Error('PNG chunk runs past end of file');
      chunks.push({ type: type, start: pos, end: end, length: len });
      pos = end;
      if (type === 'IEND') break;
    }
    return chunks;
  }

  /** Return a copy of the PNG with a pHYs chunk for `dpi`, right after IHDR (replacing any old pHYs). */
  function setPhys(pngBytes, dpi) {
    var chunks = parseChunks(pngBytes);
    if (!chunks.length || chunks[0].type !== 'IHDR') throw new Error('PNG must start with IHDR');
    var phys = physChunk(dpi);
    var parts = [pngBytes.subarray(0, 8)];
    var total = 8;
    chunks.forEach(function (c, idx) {
      if (c.type === 'pHYs') return;
      var piece = pngBytes.subarray(c.start, c.end);
      parts.push(piece);
      total += piece.length;
      if (idx === 0) {
        parts.push(phys);
        total += phys.length;
      }
    });
    var out = new Uint8Array(total);
    var off = 0;
    parts.forEach(function (p) { out.set(p, off); off += p.length; });
    return out;
  }

  /** Read pHYs back: {ppuX, ppuY, unit, dpiX, dpiY} or null. */
  function readPhys(pngBytes) {
    var chunks = parseChunks(pngBytes);
    for (var i = 0; i < chunks.length; i++) {
      if (chunks[i].type === 'pHYs') {
        var d = chunks[i].start + 8;
        var ppuX = readU32(pngBytes, d);
        var ppuY = readU32(pngBytes, d + 4);
        var unit = pngBytes[d + 8];
        return { ppuX: ppuX, ppuY: ppuY, unit: unit, dpiX: ppuX * 0.0254, dpiY: ppuY * 0.0254 };
      }
    }
    return null;
  }

  var api = {
    crc32: crc32,
    buildChunk: buildChunk,
    physChunk: physChunk,
    dpiToPixelsPerMetre: dpiToPixelsPerMetre,
    parseChunks: parseChunks,
    setPhys: setPhys,
    readPhys: readPhys
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    global.CEK = global.CEK || {};
    global.CEK.png = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
