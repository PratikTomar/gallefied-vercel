'use client';

import { artworks } from '@/lib/artworks';
import { useGalleryStore } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Info } from 'lucide-react';
import { useEffect, useState } from 'react';

const ArtworkInfo = () => {
  const currentIndex = useGalleryStore((state) => state.currentArtworkIndex);
  const isFavorite = useGalleryStore((state) => state.isFavorite);
  const toggleFavorite = useGalleryStore((state) => state.toggleFavorite);
  const setShowModal = useGalleryStore((state) => state.setShowModal);
  const favorites = useGalleryStore((state) => state.favorites);
  const [isVisible, setIsVisible] = useState(true);
  const artwork = artworks[currentIndex];
  
  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-40 max-w-2xl w-full px-4"
        >
          <div className="glass-dark rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <h1 className="text-3xl font-bold text-foreground">
                  {artwork.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {artwork.artist}
                </p>
                <p className="text-sm text-muted-foreground">
                  {artwork.year}
                </p>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(artwork.id)}
                  className={`p-3 rounded-full transition-colors cursor-pointer ${
                    isFavorite(artwork.id)
                      ? 'bg-red-500/20 text-red-500'
                      : 'glass hover:bg-white/10'
                  }`}
                  aria-label="Toggle favorite"
                >
                  <Heart
                    size={20}
                    fill={isFavorite(artwork.id) ? 'currentColor' : 'none'}
                  />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowModal(true)}
                  className="p-3 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="View details"
                >
                  <Info size={20} />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


export default ArtworkInfo;