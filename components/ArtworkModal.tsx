'use client';

import { artworks } from '@/lib/artworks';
import { useGalleryStore } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Heart, MapPin, Palette, Ruler, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

const ArtworkModal = () => {
  const showModal = useGalleryStore((state) => state.showModal);
  const setShowModal = useGalleryStore((state) => state.setShowModal);
  const currentIndex = useGalleryStore((state) => state.currentArtworkIndex);
  const isFavorite = useGalleryStore((state) => state.isFavorite);
  const toggleFavorite = useGalleryStore((state) => state.toggleFavorite);

  const artwork = artworks[currentIndex];

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  return (
    <AnimatePresence>
      {showModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 z-50 overflow-hidden"
          >
            <div className="w-full h-full bg-background/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-2xl font-bold">Artwork Details</h2>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleFavorite(artwork.id)}
                    className={`p-3 rounded-full transition-colors cursor-pointer ${
                      isFavorite(artwork.id)
                        ? 'bg-red-500/20 text-red-500'
                        : 'bg-muted hover:bg-muted/70'
                    }`}
                  >
                    <Heart size={20} fill={isFavorite(artwork.id) ? 'currentColor' : 'none'} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowModal(false)}
                    className="p-3 rounded-full cursor-pointer bg-muted hover:bg-muted/70 transition-colors"
                  >
                    <X size={20} />
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                  {/* Image */}
                  <div className="relative aspect-3/2 rounded-xl overflow-hidden bg-muted">
                    <Image
                      src={artwork.image}
                      alt={artwork.title}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>

                  {/* Details */}
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-4xl font-bold mb-2">{artwork.title}</h1>
                      <p className="text-xl text-muted-foreground">{artwork.artist}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {artwork.description}
                    </p>

                    <div className="space-y-4 pt-4 border-t border-white/10">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg">
                          <Calendar size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Year</p>
                          <p className="text-sm text-muted-foreground">{artwork.year}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-secondary/20 rounded-lg">
                          <Ruler size={20} className="text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Dimensions</p>
                          <p className="text-sm text-muted-foreground">{artwork.dimensions}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-accent/20 rounded-lg">
                          <Palette size={20} className="text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Medium</p>
                          <p className="text-sm text-muted-foreground">{artwork.medium}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg">
                          <MapPin size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Location</p>
                          <p className="text-sm text-muted-foreground">{artwork.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default ArtworkModal;
