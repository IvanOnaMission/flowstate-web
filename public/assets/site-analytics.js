/* Visitor analytics (Google Analytics 4). Page views, scroll depth and link
 * clicks only: no names, email addresses or phone numbers are passed.
 *
 * Team devices are never counted. Open any page once with ?fs-team=on on each
 * browser you use; that browser is then skipped for good. ?fs-team=off undoes it.
 * Preview, staging and local hosts are never counted either. */
(() => {
  const GA_ID = '';
  const KEY = 'fs-team';

  let team = false;
  try {
    const flag = new URLSearchParams(location.search).get(KEY);
    if (flag === 'on') localStorage.setItem(KEY, '1');
    if (flag === 'off') localStorage.removeItem(KEY);
    team = localStorage.getItem(KEY) === '1';
  } catch (e) {
    /* Storage blocked: treat as a normal visitor. */
  }

  if (team) {
    // A visible note, so the team can see at a glance that this browser is skipped.
    const show = () => {
      const note = document.createElement('div');
      note.textContent = 'Team device: not counted';
      note.setAttribute('aria-hidden', 'true');
      note.style.cssText =
        'position:fixed;left:8px;bottom:8px;z-index:2147483647;padding:4px 8px;border-radius:6px;' +
        'background:rgba(0,0,0,.72);color:#fff;font:600 11px/1.3 system-ui,sans-serif;pointer-events:none';
      document.body.appendChild(note);
    };
    if (document.body) show();
    else addEventListener('DOMContentLoaded', show);
    return;
  }

  if (!GA_ID) return;
  if (!['flowstate.net.nz', 'www.flowstate.net.nz'].includes(location.hostname)) return;
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // No advertising features: this is for reading the site's own traffic only.
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(script);
})();
