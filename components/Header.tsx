'use client';

import { useGalleryStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { GalleryHorizontal, Maximize, Menu, Minimize, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';


const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const showSidebar = useGalleryStore((state) => state.showSidebar);
  const setShowSidebar = useGalleryStore((state) => state.setShowSidebar);
  const isFullscreen = useGalleryStore((state) => state.isFullscreen);
  const setIsFullscreen = useGalleryStore((state) => state.setIsFullscreen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [setIsFullscreen]);


  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark shadow-lg' : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-linear-to-br from-primary via-secondary to-accent rounded-lg flex items-center justify-center">
                <GalleryHorizontal className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-linear-to-r  from-primary to-secondary bg-clip-text text-transparent dark:text-white">
                Gallefied
              </span>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSidebar(!showSidebar)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg glass hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Menu size={20} />
                <span>Artworks</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleFullscreen}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg glass hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </motion.button>
            </nav>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSidebar(!showSidebar)}
              className="md:hidden p-2 rounded-lg glass hover:bg-white/10"
            >
              {showSidebar ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <Sidebar />
    </>
  );
}

export default Header;