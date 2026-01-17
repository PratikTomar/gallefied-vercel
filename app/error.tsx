'use client';

import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Gallery error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-background via-muted to-background px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="flex justify-center">
          <div className="p-4 bg-red-500/10 rounded-full">
            <AlertCircle className="w-16 h-16 text-red-500" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-foreground">
          Something Went Wrong
        </h2>
        <p className="text-muted-foreground">
          The gallery encountered an unexpected error. Don't worry, we can try again.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={reset}
          className="flex items-center gap-2 px-6 py-3 bg-primary cursor-pointer text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors mx-auto"
        >
          <RefreshCw size={20} />
          Try Again
        </motion.button>
      </motion.div>
    </div>
  );
}
