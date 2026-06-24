import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SavedPluginsState {
  savedIds: string[];
  toggle: (pluginId: string) => void;
  isSaved: (pluginId: string) => boolean;
}

export const useSavedPluginsStore = create<SavedPluginsState>()(
  persist(
    (set, get) => ({
      savedIds: [],
      toggle: (pluginId) =>
        set((s) => ({
          savedIds: s.savedIds.includes(pluginId)
            ? s.savedIds.filter((id) => id !== pluginId)
            : [...s.savedIds, pluginId],
        })),
      isSaved: (pluginId) => get().savedIds.includes(pluginId),
    }),
    { name: 'mba-saved-plugins', storage: createJSONStorage(() => AsyncStorage) }
  )
);
