// 個人資料只存在這支手機的瀏覽器（localStorage），程式沒有任何上傳的路徑。
const KEY = 'survival-map.v1';
const EMPTY = { scenario: 'war', places: [null, null, null], phone: '', contactName: '', contactPhone: '', note: '' };
let state = { ...EMPTY };
let saved = true;

export function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    state = { ...EMPTY, ...raw, places: [0, 1, 2].map((i) => raw.places?.[i] ?? null) };
  } catch { saved = false; }
  return state;
}
export const get = () => state;
export function set(patch) {
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); saved = true; } catch { saved = false; }
  return saved;
}
export function clear() {
  const { scenario } = state;
  state = { ...EMPTY, places: [null, null, null], scenario };
  try { localStorage.removeItem(KEY); } catch { /* 無痕模式沒有東西可刪 */ }
}
export const canSave = () => saved;
