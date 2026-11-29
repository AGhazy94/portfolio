// Inline head scripts for the home page; Netlify's Language redirect ignored nf_lang on some edge nodes.

// A picked language (nf_lang) wins; without one, only an arrival from outside follows the browser language.
export const toArabicHome = `(() => {
  const picked = document.cookie.match(/(?:^|; )nf_lang=([^;]*)/)?.[1];
  let from = '';
  try {
    from = new URL(document.referrer).origin;
  } catch {}
  const lang = picked ?? (from === location.origin ? '' : (navigator.languages?.[0] ?? navigator.language ?? ''));
  if (!/^ar\\b/i.test(lang)) return;
  // An empty value hands over a direct visit, so the Arabic page doesn't count it as internal.
  if (from !== location.origin) window.name = 'lang-referrer:' + (/^https?:/.test(from) ? from : '');
  document.documentElement.dataset.langRedirect = '';
  location.replace('/ar/' + location.search + location.hash);
})();`;

// Restores the outside referrer across that redirect, before attribution and analytics read it.
export const restoreReferrer = `(() => {
  const handed = /^lang-referrer:((?:https?:\\/\\/[^/]+)?)$/.exec(window.name);
  if (!handed) return;
  window.name = '';
  const from = handed[1];
  try {
    const via = new URL(document.referrer);
    if (via.origin !== location.origin || via.pathname !== '/') return;
  } catch {
    return;
  }
  Object.defineProperty(document, 'referrer', { value: from && from + '/', configurable: true });
})();`;
