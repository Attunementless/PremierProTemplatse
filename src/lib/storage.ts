/**
 * Local storage utility for saving/loading templates
 */

interface StorageItem {
  [key: string]: unknown;
}

const STORAGE_PREFIX = "protemplates_";

/**
 * Get item from localStorage
 * @param key - Storage key
 * @returns Parsed value or null
 */
export function getItem<T = unknown>(key: string): T | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Failed to get item from storage: ${key}`, error);
    return null;
  }
}

/**
 * Set item in localStorage
 * @param key - Storage key
 * @param value - Value to store
 */
export function setItem<T = unknown>(key: string, value: T): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to set item in storage: ${key}`, error);
  }
}

/**
 * Remove item from localStorage
 * @param key - Storage key
 */
export function removeItem(key: string): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch (error) {
    console.error(`Failed to remove item from storage: ${key}`, error);
  }
}

/**
 * Clear all storage items with prefix
 */
export function clear(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error("Failed to clear storage", error);
  }
}
