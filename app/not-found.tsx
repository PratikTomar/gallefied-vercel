'use client';

import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Link from 'next/link';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-background via-muted to-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-6 px-4"
      >
        <h1 className="text-9xl font-bold bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-3xl font-semibold text-foreground">
          Artwork Not Found
        </h2>
        <p className="text-muted-foreground max-w-md">
          The artwork you're looking for seems to have wandered off the gallery walls.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <Home size={20} />
              Back to Gallery
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default NotFound;