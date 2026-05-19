const KEY = 'goel_property_favorites';

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().includes(Number(id));
}

export function toggleFavorite(id) {
  const numId = Number(id);
  const list = getFavorites();
  const next = list.includes(numId) ? list.filter((x) => x !== numId) : [...list, numId];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('favorites-changed'));
  return next.includes(numId);
}
