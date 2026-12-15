import { create } from 'zustand'
import type { SectionId } from '../data/portfolio'

export type Quality = 'high' | 'low'

interface AppState {
  activeSection: SectionId
  setActiveSection: (s: SectionId) => void
  panelOpen: boolean
  openPanel: (s: SectionId) => void
  closePanel: () => void

  hoveredObject: string | null
  setHoveredObject: (id: string | null) => void

  loadingProgress: number
  setLoadingProgress: (n: number) => void
  loaded: boolean
  setLoaded: (v: boolean) => void

  soundEnabled: boolean
  toggleSound: () => void

  quality: Quality
  setQuality: (q: Quality) => void

  webglSupported: boolean
  setWebglSupported: (v: boolean) => void

  showTutorial: boolean
  dismissTutorial: () => void

  cameraTarget: string | null
  setCameraTarget: (t: string | null) => void

  // signal for camera to return home
  cameraHomeNonce: number
  goHome: () => void
}

export const useStore = create<AppState>((set) => ({
  activeSection: 'home',
  setActiveSection: (s) => set({ activeSection: s }),
  panelOpen: false,
  openPanel: (s) =>
    set({ activeSection: s, panelOpen: s !== 'home', cameraTarget: s === 'home' ? 'home' : s }),
  closePanel: () =>
    set((state) => ({
      panelOpen: false,
      activeSection: 'home',
      cameraTarget: 'home',
      cameraHomeNonce: state.cameraHomeNonce + 1,
    })),

  hoveredObject: null,
  setHoveredObject: (id) => set({ hoveredObject: id }),

  loadingProgress: 0,
  setLoadingProgress: (n) => set({ loadingProgress: n }),
  loaded: false,
  setLoaded: (v) => set({ loaded: v }),

  soundEnabled: false,
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  quality: 'high',
  setQuality: (q) => set({ quality: q }),

  webglSupported: true,
  setWebglSupported: (v) => set({ webglSupported: v }),

  showTutorial: true,
  dismissTutorial: () => {
    try {
      localStorage.setItem('nexus_tutorial_seen', '1')
    } catch {
      /* ignore */
    }
    set({ showTutorial: false })
  },

  cameraTarget: null,
  setCameraTarget: (t) => set({ cameraTarget: t }),

  cameraHomeNonce: 0,
  goHome: () =>
    set((s) => ({
      activeSection: 'home',
      panelOpen: false,
      cameraTarget: 'home',
      cameraHomeNonce: s.cameraHomeNonce + 1,
    })),
}))

export function initTutorialSeen() {
  try {
    if (localStorage.getItem('nexus_tutorial_seen') === '1') {
      useStore.setState({ showTutorial: false })
    }
  } catch {
    /* ignore */
  }
}
