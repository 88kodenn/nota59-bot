(() => {
'use strict';
const init = window.Telegram?.WebApp?.initData;
if (!init || window.__n59Stats) return;
window.__n59Stats = true;
const send = body => {
  try {
    fetch('/api/track', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(Object.assign({initData: init}, body)),
      keepalive: true
    }).catch(() => {});
  } catch (e) {}
};
send({kind: 'open'});
const prefix = 'Открыть аромат ';
let lastName = '', lastAt = 0;
document.addEventListener('click', e => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target || target.closest('.n59-favorite') || target.closest('.cover>img')) return;
  const card = target.closest('#catalog .card');
  const label = card?.querySelector('.more')?.getAttribute('aria-label') || '';
  if (!label.startsWith(prefix)) return;
  const name = label.slice(prefix.length);
  const items = typeof data !== 'undefined' && Array.isArray(data?.items) ? data.items : [];
  const product = items.find(item => item.name === name);
  if (!product) return;
  const now = Date.now();
  if (name === lastName && now - lastAt < 3000) return;
  lastName = name;
  lastAt = now;
  send({kind: 'view', name: product.name});
}, true);
})();
