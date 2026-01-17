import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GalleryState } from './type';


export const useGalleryStore = create<GalleryState>()(
  persist(
    (set, get) => ({
      currentArtworkIndex: 0,
      setCurrentArtworkIndex: (index) => set({ currentArtworkIndex: index }),
      
      favorites: [],
      toggleFavorite: (id) => set((state) => ({
        
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((fav) => fav !== id)
          : [...state.favorites, id],

      })),
      isFavorite: (id) => get().favorites.includes(id),
      
      
      showControls: true,
      setShowControls: (show) => set({ showControls: show }),
      
      showSidebar: false,
      setShowSidebar: (show) => set( { showSidebar: show }),
      
      showModal: false,
      setShowModal: (show) => set({ showModal: show }),
      
      isFullscreen: false,
      setIsFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
      
      isLoading: true,
      setIsLoading: (loading) => set({ isLoading: loading }),
      
      loadingProgress: 0,
      setLoadingProgress: (progress) => set({ loadingProgress: progress }),

      toggle: false,
      setToggle: (value) => set({ toggle: value }),
    }),
    {
      name: 'gallery-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        showControls: state.showControls,
      }),
    }
  )
);
