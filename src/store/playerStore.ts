import { create } from "zustand";
import type { Videos } from "../types/video";

type PlayerState={
    currentVideo : Videos | null
    isOpen : boolean,

    //for mini player(drag & play);
    isMinimized : boolean,

    openVideo : (video:Videos) => void,
    close : () => void,
    minimize: () => void,
  expand: () => void,
  playNext: (nextVideo: Videos) => void,
  restore: () => void
};

export const usePlayerStore = create<PlayerState>((set) => ({

  currentVideo: null,
  isOpen: false,
  isMinimized: false,

  openVideo:(video) => set({
    currentVideo: video,
    isOpen: true,
    isMinimized: false
  }),

  close: () =>
    set({
      currentVideo: null,
      isOpen: false,
      isMinimized: false
    }),

  // ✅ KEY FIX
  minimize: () =>
    set({
      isMinimized: true,
      isOpen: false
    }),

  expand: () =>
    set({
      isMinimized: false,
      isOpen: true
    }),

  playNext: (v) =>
    set({
      currentVideo: v,
      isOpen: true,
      isMinimized: false,
    }),

  // ✅ same as expand
  restore: () =>
    set({
      isMinimized: false,
      isOpen: true
    }),

}))
