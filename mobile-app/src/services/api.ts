import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShortItem } from '../types';
import { FALLBACK_SHORTS } from '../data/fallbackData';

// Can point to https://allai.news/api/shorts.json or a local development endpoint
const API_URL = 'https://allai.news/api/shorts.json';
const CACHE_KEY = '@all_ai_shorts_cache';
const BOOKMARKS_KEY = '@all_ai_bookmarks';

export async function fetchShorts(): Promise<ShortItem[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(API_URL, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }

    const json = await res.json();
    if (json && Array.isArray(json.data) && json.data.length > 0) {
      // Save to offline cache
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(json.data));
      return json.data;
    }
    throw new Error('Invalid feed structure');
  } catch (error) {
    // Attempt to load from offline cache
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore cache read error
    }

    // Fall back to built-in bundled dataset
    return FALLBACK_SHORTS;
  }
}

export async function getBookmarks(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(BOOKMARKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function toggleBookmark(id: string): Promise<string[]> {
  try {
    const current = await getBookmarks();
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
