'use client';

import { artworks } from '@/lib/artworks';
import { useGalleryStore } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Search, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const Sidebar = () => {
  const showSidebar = useGalleryStore((state) => state.showSidebar);
  const setShowSidebar = useGalleryStore((state) => state.setShowSidebar);
  const currentIndex = useGalleryStore((state) => state.currentArtworkIndex);
  const setCurrentIndex = useGalleryStore((state) => state.setCurrentArtworkIndex);
  const isFavorite = useGalleryStore((state) => state.isFavorite);
  const favorites = useGalleryStore((state) => state.favorites);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredArtworks = artworks.filter((artwork) => {
    const matchesSearch =
      artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorites = !showFavoritesOnly || isFavorite(artwork.id);
    return matchesSearch && matchesFavorites;
  });

  const handleArtworkClick = (index: number) => {
    setCurrentIndex(index);
    setShowSidebar(false);
  };

  return (
    <AnimatePresence>
      {showSidebar && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSidebar(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-background/95 backdrop-blur-xl z-50 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Artworks</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowSidebar(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Search artworks or artists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              {/* Favorites filter */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`mt-3 w-full flex items-center justify-center cursor-pointer gap-2 px-4 py-2 rounded-lg transition-colors ${
                  showFavoritesOnly
                    ? 'bg-red-500/20 text-red-500'
                    : 'bg-muted/50 hover:bg-muted'
                }`}
              >
                <Heart size={16} fill={showFavoritesOnly ? 'currentColor' : 'none'} />
                <span className="text-sm">
                  {showFavoritesOnly ? 'Show All' : `Favorites (${favorites.length})`}
                </span>
              </motion.button>
            </div>

            {/* Artwork list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredArtworks.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No artworks found</p>
                </div>
              ) : (
                filteredArtworks.map((artwork) => (
                  <motion.div
                    key={artwork.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleArtworkClick(artwork.id)}
                    className={`relative p-3 rounded-xl cursor-pointer transition-all ${
                      currentIndex === artwork.id
                        ? 'bg-primary/20 ring-2 ring-primary'
                        : 'bg-muted/30 hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                        <Image
                          src={artwork.image}
                          alt={artwork.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">
                          {artwork.title}
                        </h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {artwork.artist}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {artwork.year}
                        </p>
                      </div>
                      {isFavorite(artwork.id) && (
                        <Heart size={16} className="text-red-500 flex-shrink-0" fill="currentColor" />
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Sidebar;