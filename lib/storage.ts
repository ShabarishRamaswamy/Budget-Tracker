import AsyncStorage from "@react-native-async-storage/async-storage";
import { Entry, DaySection } from "./types";
import { toYMD } from "./format";

const KEY = "ENTRIES_V1"; // JSON-ready for future export

// Shape stored:
// { "YYYY-MM-DD": Entry[] }
export type Store = Record<string, Entry[]>;

const readStore = async (): Promise<Store> => {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Store;
  } catch {
    return {};
  }
};

const writeStore = async (store: Store) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(store));
};

export const saveEntry = async (entry: Entry) => {
  const day = toYMD(entry.createdAt);
  const store = await readStore();
  const arr = store[day] ?? [];
  arr.unshift(entry); // newest first within the day
  store[day] = arr;
  await writeStore(store);
};

export const getAllEntriesGrouped = async (): Promise<DaySection[]> => {
  const store = await readStore();
  const days = Object.keys(store).sort((a, b) => (a < b ? 1 : -1)); // newest first
  return days.map((day) => {
    const data = store[day] ?? [];
    const total = data.reduce((s, e) => s + (e.amount || 0), 0);
    return { key: day, total, data } as DaySection;
  });
};
