'use client';

import { useGalleryStore } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Keyboard, Mouse, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const ControlsGuide = () => {
  const showControls = useGalleryStore((state) => state.showControls);
  const setShowControls = useGalleryStore((state) => state.setShowControls);
  const [hasSeenGuide, setHasSeenGuide] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem('hasSeenControlsGuide');
    if (seen) {
      setHasSeenGuide(true);
      setShowControls(false);
    } else {
      setTimeout(() => {
        setShowControls(true);
      }, 3000);
    }
  }, [setShowControls]);

  const handleDismiss = () => {
    setShowControls(false);
    localStorage.setItem('hasSeenControlsGuide', 'true');
    setHasSeenGuide(true);
  };

  return (
    <AnimatePresence>
      {showControls && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-8 right-8 z-40 max-w-sm"
        >
          <div className="glass-dark rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">
                Gallery Controls
              </h3>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDismiss}
                className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="space-y-4">
              {/* Mouse controls */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Mouse size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Mouse Wheel</p>
                  <p className="text-xs text-muted-foreground">
                    Scroll to rotate gallery
                  </p>
                </div>
              </div>

              {/* Keyboard controls */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-secondary/20 rounded-lg">
                  <Keyboard size={20} className="text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Arrow Keys</p>
                  <p className="text-xs text-muted-foreground">
                    ← → to navigate artworks
                  </p>
                </div>
              </div>

              {/* Click controls */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-accent/20 rounded-lg flex gap-1">
                  <ArrowLeft size={16} className="text-accent" />
                  <ArrowRight size={16} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium text-sm">Navigation Arrows</p>
                  <p className="text-xs text-muted-foreground">
                    Click arrows on artworks
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ControlsGuide;