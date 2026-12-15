// Browser-only adapter selected by Metro for the portfolio build.
// No runtime AsyncStorage import: that would resolve back to this module.
const PREFIX = "somata-portfolio:v1:";
const key = (k: string) => PREFIX + k;
const getItem = async (k: string) => window.localStorage.getItem(key(k));
const setItem = async (k: string, v: string) => { window.localStorage.setItem(key(k), v); };
const removeItem = async (k: string) => { window.localStorage.removeItem(key(k)); };
const getAllKeys = async () => Object.keys(window.localStorage).filter(k => k.startsWith(PREFIX)).map(k => k.slice(PREFIX.length));
const multiRemove = async (keys: readonly string[]) => { for (const k of keys) await removeItem(k); };
const clear = async () => multiRemove(await getAllKeys());
const multiGet = async (keys: readonly string[]) => Promise.all(keys.map(async k => [k, await getItem(k)] as [string, string | null]));
const multiSet = async (entries: readonly (readonly [string, string])[]) => { for (const [k,v] of entries) await setItem(k,v); };
function merge(a: any, b: any): any {
  if (!b || typeof b !== "object" || Array.isArray(b)) return b;
  const out = { ...(a && typeof a === "object" && !Array.isArray(a) ? a : {}) };
  for (const k of Object.keys(b)) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    out[k] = merge(out[k], b[k]);
  }
  return out;
}
const mergeItem = async (k: string, v: string) => {
  const old = await getItem(k);
  await setItem(k, JSON.stringify(merge(old === null ? {} : JSON.parse(old), JSON.parse(v))));
};
const multiMerge = async (entries: readonly (readonly [string, string])[]) => { for (const [k,v] of entries) await mergeItem(k,v); };
const storage = { getItem, setItem, removeItem, getAllKeys, clear, multiGet, multiSet, multiRemove, mergeItem, multiMerge, flushGetRequests: () => {} };
export default storage;
