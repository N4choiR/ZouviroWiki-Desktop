import { create } from "zustand";
import type { Wiki } from "../types/wiki";

interface WikiState {
  installedWikis: Wiki[];
  selectedWikiId: string | null;
  addWiki: (wiki: Wiki) => void;
  removeWiki: (id: string) => void;
  selectWiki: (id: string | null) => void;
}

export const useWikiStore = create<WikiState>((set) => ({
  installedWikis: [],
  selectedWikiId: null,

  addWiki: (wiki) =>
    set((state) => ({
      installedWikis: [
        ...state.installedWikis.filter((item) => item.id !== wiki.id),
        { ...wiki, status: "installed" },
      ],
    })),

  removeWiki: (id) =>
    set((state) => ({
      installedWikis: state.installedWikis.filter((wiki) => wiki.id !== id),
      selectedWikiId:
        state.selectedWikiId === id ? null : state.selectedWikiId,
    })),

  selectWiki: (id) => set({ selectedWikiId: id }),
}));
