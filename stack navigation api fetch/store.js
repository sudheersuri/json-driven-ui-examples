import { create } from 'zustand';
import { Platform } from 'react-native';

const BASE_URL = Platform.OS === 'android' ? 'http://192.168.2.17:3000' : 'http://localhost:3000';
const LAYOUT_URL = `${BASE_URL}/layout`;

export const useLayoutStore = create((set) => ({
  // Initial State
  layoutData: null,
  loading: true,
  error: null,
  layoutVersion: 0,

  // Action to fetch data
  fetchLayout: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(LAYOUT_URL);
      const json = await res.json();
      // set updates the store state and triggers a re-render in components
      set({ layoutData: json, loading: false });
    } catch (e) {
      set({ error: e, loading: false });
    }
  },
}));