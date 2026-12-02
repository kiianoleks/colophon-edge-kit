/* Colophon Edge Kit — printer profiles (single data file).
 * Every number here comes from public sources and is UNVERIFIED. Never present a profile as "compatible".
 * `name` is a product name (not translated). `noteKey` / `statusKey` point to i18n strings;
 * `note` and `status` keep the English wording for anyone reading this file.
 * Classic script (window.CEK.printers) or CommonJS module (Node, for tests).
 */
(function (global) {
  'use strict';

  var STATUS_UNVERIFIED = 'spec from public sources, unverified';

  var list = [
    {
      id: 'eufymake-e1',
      name: 'eufyMake E1',
      bedWidthMm: 330,
      bedDepthMm: 420,
      maxObjectHeightMm: 50,
      status: STATUS_UNVERIFIED,
      statusKey: 'printer.status.unverified',
      note: 'Bed 330 x 420 mm. Sources disagree on max object height (about 50-60 mm); the lower value is used. A standing book does NOT fit.',
      noteKey: 'printer.note.eufymake-e1'
    },
    {
      id: 'morpho-pro',
      name: 'Morpho Pro',
      bedWidthMm: 330,
      bedDepthMm: 220,
      maxObjectHeightMm: 168,
      status: STATUS_UNVERIFIED,
      statusKey: 'printer.status.unverified',
      note: 'Chamber 330 x 220 x 168 mm.',
      noteKey: 'printer.note.morpho-pro'
    },
    {
      id: 'procolored-v11-pro',
      name: 'Procolored V11 Pro',
      bedWidthMm: 287,
      bedDepthMm: 420,
      maxObjectHeightMm: 140,
      status: STATUS_UNVERIFIED,
      statusKey: 'printer.status.unverified',
      note: 'Bed 287 x 420 mm, height 140 mm.',
      noteKey: 'printer.note.procolored-v11-pro'
    },
    {
      id: 'custom',
      name: 'Custom',
      nameKey: 'printer.custom',
      bedWidthMm: 330,
      bedDepthMm: 420,
      maxObjectHeightMm: 100,
      status: 'entered by you',
      statusKey: 'printer.status.custom',
      note: 'Enter the values from your own printer manual.',
      noteKey: 'printer.note.custom'
    }
  ];

  function byId(id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  var api = { list: list, byId: byId, STATUS_UNVERIFIED: STATUS_UNVERIFIED, DEFAULT_ID: 'procolored-v11-pro' };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    global.CEK = global.CEK || {};
    global.CEK.printers = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
