'use client';

import { useGalleryStore } from '@/lib/store';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const isLoading = useGalleryStore((state) => state.isLoading);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-linear-to-br from-background via-muted to-background"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-8"
          >
            {/* Logo/Icon */}
            <div className="relative">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="w-24 h-24 mx-auto"
              >
                <div className="absolute inset-0 bg-linear-to-r from-primary via-secondary to-accent rounded-full opacity-20 blur-xl" />
                <div className="relative w-full h-full bg-linear-to-r from-primary via-secondary to-accent rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 bg-background rounded-full" />
                </div>
              </motion.div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-4xl font-bold bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                3D Art Gallery
              </h1>
              <p className="text-muted-foreground">Loading masterpieces...</p>
            </div>

            {/* Progress bar */}
            <div className="w-64 mx-auto space-y-2">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-linear-to-r from-primary via-secondary to-accent"
                />
              </div>
              <p className="text-sm text-muted-foreground text-center">{progress}%</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
