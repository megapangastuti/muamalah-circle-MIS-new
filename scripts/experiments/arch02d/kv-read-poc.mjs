// Isolated contract experiment. This module is not imported by the production Worker.
// readRaw(key) has the same resolved values and rejection behavior as MC_KV.get(key).
export function createFallbackJsonReader({ readRaw } = {}) {
  return async function read(key, fallback) {
    if (!readRaw) return fallback;
    try {
      const raw = await readRaw(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
}
