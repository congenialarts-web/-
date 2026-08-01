export interface CustomRenderingItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'aerial' | 'creative';
  categoryLabel: string;
  imageUrl: string; // Base64 data URL
  dimensions: string;
  description: string;
  promptText: string;
  architecturalDetails: string[];
  isRealUpload?: boolean;
  uploadedAt?: string;
}

const DB_NAME = 'ASA_Gallery_DB';
const STORE_NAME = 'custom_images';
const DELETED_PRESETS_KEY = 'ASA_deleted_preset_ids';

// IndexedDB Helper
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Get custom uploaded images from IndexedDB
export async function loadCustomImages(): Promise<CustomRenderingItem[]> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => {
        resolve(request.result || []);
      };
      request.onerror = () => resolve([]);
    });
  } catch (err) {
    console.warn('Failed to load images from IndexedDB, trying localStorage fallback:', err);
    try {
      const raw = localStorage.getItem('ASA_custom_images_backup');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}

// Save a custom uploaded image
export async function saveCustomImage(item: CustomRenderingItem): Promise<boolean> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.put(item);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
    return true;
  } catch (err) {
    console.warn('IndexedDB save failed, using localStorage fallback:', err);
    try {
      const current = await loadCustomImages();
      const updated = [item, ...current.filter((i) => i.id !== item.id)];
      localStorage.setItem('ASA_custom_images_backup', JSON.stringify(updated.slice(0, 10)));
      return true;
    } catch {
      return false;
    }
  }
}

// Delete custom image
export async function deleteCustomImageFromDB(id: string): Promise<boolean> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
    return true;
  } catch (err) {
    console.warn('Failed to delete from IndexedDB:', err);
    return false;
  }
}

// Track deleted default presets so they stay deleted
export function getDeletedPresetIds(): string[] {
  try {
    const raw = localStorage.getItem(DELETED_PRESETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markPresetDeleted(id: string): void {
  try {
    const deleted = getDeletedPresetIds();
    if (!deleted.includes(id)) {
      deleted.push(id);
      localStorage.setItem(DELETED_PRESETS_KEY, JSON.stringify(deleted));
    }
  } catch (e) {
    console.error(e);
  }
}

export function markAllPresetsDeleted(presetIds: string[]): void {
  try {
    localStorage.setItem(DELETED_PRESETS_KEY, JSON.stringify(presetIds));
  } catch (e) {
    console.error(e);
  }
}

export function clearDeletedPresetsRecord(): void {
  try {
    localStorage.removeItem(DELETED_PRESETS_KEY);
  } catch (e) {
    console.error(e);
  }
}

export async function clearAllUploadedImages(): Promise<boolean> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
    localStorage.removeItem('ASA_custom_images_backup');
    return true;
  } catch (err) {
    console.warn('Failed to clear IndexedDB:', err);
    localStorage.removeItem('ASA_custom_images_backup');
    return false;
  }
}
