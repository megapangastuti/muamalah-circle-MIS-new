// Transitional KV JSON read boundary; readRaw retains the binding's method receiver.
function mcCreateJsonReader(readRaw) {
  return async function (key, fallback) {
    if (!readRaw) return fallback;
    try {
      let raw = await readRaw(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
}
