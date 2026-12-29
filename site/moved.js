// 舊網址只做三件事：拿掉舊的離線程式、列出還留在這裡的約定、讓人清除。
const KEYS = ['survival-map.v1', 'survival-map.v2', 'survival-map.broken'];
function lines(raw) {
  let s;
  try { s = JSON.parse(raw); } catch { return [raw]; }
  const contacts = s.contacts ?? [{ name: s.contactName, phone: s.contactPhone }];
  return [
    ...(s.places ?? []).map((p, i) => p && `會合點 ${i + 1}：${p.name}（${Number(p.lat).toFixed(5)}, ${Number(p.lng).toFixed(5)}）`),
    s.phone && `約定電話：${s.phone}`,
    ...contacts.map((c, i) => (c.name || c.phone) && `外地聯絡人 ${i + 1}：${[c.name, c.phone].filter(Boolean).join('，')}`),
    s.note && `備註：${s.note}`,
  ].filter(Boolean);
}
const kept = KEYS.map((k) => localStorage.getItem(k)).filter(Boolean).flatMap(lines);
document.querySelector('#text').textContent = kept.join('\n');
document.querySelector('#kept').hidden = !kept.length;
document.querySelector('#clear').addEventListener('click', () => { KEYS.forEach((k) => localStorage.removeItem(k)); document.querySelector('#kept').hidden = true; });
