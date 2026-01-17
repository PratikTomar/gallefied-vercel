import { type ClassValue, clsx } from 'clsx';
import { artworks } from '../lib/artworks';
import { Artwork } from './type';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatArtworkTitle(title: string): string {
  return title.length > 50 ? `${title.substring(0, 47)}...` : title;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}


export const getArtworkById = (id: number): Artwork | undefined => {
  return artworks.find((artwork) => artwork.id === id);
};

export const getNextArtworkId = (currentId: number): number => {
  return (currentId + 1) % artworks.length;
};

export const getPreviousArtworkId = (currentId: number): number => {
  return (currentId - 1 + artworks.length) % artworks.length;
};
