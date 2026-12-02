/* Colophon Edge Kit - site configuration. THE ONLY FILE YOU EDIT BEFORE PUBLISHING.
 *
 * 1. Replace both e-mail addresses below with real ones.
 *    CONTACT_EMAIL - shown in the footer and used for "tell us how it went" / "notify me" links.
 *    SURVEY_EMAIL  - the inbox that receives survey answers (parse them with tools/parse_answers.py).
 * 2. Keep SITE_VERSION in step with the files (it is written into every survey answer).
 *
 * While an address still contains REPLACE_BEFORE_PUBLISH (or ends in @example.org) every page shows a red
 * "NOT CONFIGURED" banner, so nobody publishes this by accident. build.py also prints a warning.
 * build.py never overwrites this file once it exists in site/. */
(function (g) {
  var cfg = {
    CONTACT_EMAIL: "partners@eurobridge.online",
    SURVEY_EMAIL: "partners@eurobridge.online",
    SITE_VERSION: "0.1"
  };
  if (typeof module === 'object' && module.exports) { module.exports = cfg; } else { g.CEK_CONFIG = cfg; }
})(typeof globalThis !== 'undefined' ? globalThis : this);
