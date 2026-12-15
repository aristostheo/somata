// Metro uses this adapter only for browser portfolio builds.
import AsyncStorage from "@react-native-async-storage/async-storage";
const PREFIX = "somata-portfolio:v1:";
const key = (k: string) => PREFIX + k;
const getAllKeys = async () => (await AsyncStorage.getAllKeys()).filter(k => k.startsWith(PREFIX)).map(k => k.slice(PREFIX.length));
const clear = async () => { const keys = await getAllKeys(); if (keys.length) await AsyncStorage.multiRemove(keys.map(key)); };
const storage: typeof AsyncStorage = {
  ...AsyncStorage,
  getItem: (k) => AsyncStorage.getItem(key(k)),
  setItem: (k, v) => AsyncStorage.setItem(key(k), v),
  removeItem: (k) => AsyncStorage.removeItem(key(k)),
  getAllKeys,
  clear,
  multiGet: async (keys) => (await AsyncStorage.multiGet(keys.map(key))).map(([k,v]) => [k.slice(PREFIX.length), v] as [string,string|null]),
  multiSet: (entries) => AsyncStorage.multiSet(entries.map(([k,v]) => [key(k),v])),
  multiRemove: (keys) => AsyncStorage.multiRemove(keys.map(key)),
  mergeItem: (k,v) => AsyncStorage.mergeItem(key(k),v),
  multiMerge: (entries) => AsyncStorage.multiMerge(entries.map(([k,v]) => [key(k),v])),
};
export default storage;
