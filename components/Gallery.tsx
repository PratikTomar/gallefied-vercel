'use client';

import { useGalleryStore } from '@/lib/store';
import { Canvas } from '@react-three/fiber';
import { useEffect } from 'react';
import GalleryScene from './GalleryScene';

const Gallery = () => {
  const setIsLoading = useGalleryStore((state) => state.setIsLoading);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [setIsLoading]);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <GalleryScene />
      </Canvas>
    </div>
  );
}

export default Gallery;