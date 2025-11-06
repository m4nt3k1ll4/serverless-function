export function getTime(start) {
  return Date.now() - start;
}

export function isEmpty(obj) {
  return !obj || Object.keys(obj).length === 0;
}

export function formatMs(ms) {
  return `${(ms / 1000).toFixed(2)}s`;
}
