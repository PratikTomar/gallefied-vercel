export interface GalleryState {
  currentArtworkIndex: number;
  setCurrentArtworkIndex: (index: number) => void;
  
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  
  showControls: boolean;
  setShowControls: (show: boolean) => void;
  
  showSidebar: boolean;
  setShowSidebar: (show: boolean) => void;
  
  showModal: boolean;
  setShowModal: (show: boolean) => void;
  
  isFullscreen: boolean;
  setIsFullscreen: (fullscreen: boolean) => void;
  
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  
  loadingProgress: number;
  setLoadingProgress: (progress: number) => void;

  toggle: boolean;
  setToggle: (value: boolean) => void;
}


export interface Artwork {
  id: number;
  title: string;
  artist: string;
  year: string;
  image: string;
  description: string;
  dimensions: string;
  medium: string;
  location: string;
}

export interface ArtworkProps {
  artwork: Artwork;
  index: number;
  angle: number;
  onRotate: (direction: number, newIndex: number) => void;
  totalCount: number;
}