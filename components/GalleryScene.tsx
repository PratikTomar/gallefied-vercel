'use client';

import { artworks } from '@/lib/artworks';
import { useGalleryStore } from '@/lib/store';
import { MeshReflectorMaterial } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Artwork from './Artwork';
import { Reflector } from 'three/addons/objects/Reflector.js';


const GalleryScene = () => {
  const rootNodeRef = useRef<THREE.Group>(null);
  const { scene } = useThree();
  const currentIndex = useGalleryStore((state) => state.currentArtworkIndex);
  const setCurrentIndex = useGalleryStore((state) => state.setCurrentArtworkIndex);

  const targetRotation = useRef(0);
  const count = artworks.length;

  // Update target rotation when index changes
  useEffect(() => {
    targetRotation.current = -(2 * Math.PI / count) * currentIndex;
  }, [currentIndex, count]);

  // Smooth rotation animation
  useFrame(() => {
    if (rootNodeRef.current) {
      const diff = targetRotation.current - rootNodeRef.current.rotation.y;
      rootNodeRef.current.rotation.y += diff * 0.1;
    }
  });

  const handleRotate = (direction: number, newIndex: number) => {
    setCurrentIndex(newIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        const newIndex = (currentIndex - 1 + count) % count;
        setCurrentIndex(newIndex);
      } else if (e.key === 'ArrowRight') {
        const newIndex = (currentIndex + 1) % count;
        setCurrentIndex(newIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, count, setCurrentIndex]);

  // Mouse wheel navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const direction = e.deltaY > 0 ? 1 : -1;
      const newIndex = (currentIndex + direction + count) % count;
      setCurrentIndex(newIndex);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentIndex, count, setCurrentIndex]);

  useEffect(() => {
    const reflector = new Reflector(
      new THREE.CircleGeometry(10),
      {
        color: 0x303030,
        textureWidth: window.innerWidth * window.devicePixelRatio,
        textureHeight: window.innerHeight * window.devicePixelRatio,
      }
    );

    reflector.position.set(0, -1.1, 0);
    reflector.rotateX(-Math.PI / 2);
    scene.add(reflector);

    return () => {
      scene.remove(reflector);
      reflector.geometry.dispose();
      reflector.material.dispose();
    };
  }, [scene]);

  return (
    <>
      <ambientLight intensity={1.6} />

      <spotLight
        position={[0, 5, 0]}
        intensity={100}
        distance={10}
        angle={0.65}
        penumbra={0.5}
        castShadow
      />

      <group ref={rootNodeRef}>
        {artworks.map((artwork, index) => {
          const angle = (2 * Math.PI / count) * index;
          return (
            <Artwork
              key={artwork.id}
              artwork={artwork}
              index={index}
              angle={angle}
              onRotate={handleRotate}
              totalCount={count}
            />
          );
        })}
      </group>


      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <planeGeometry args={[20, 20]} />
        <MeshReflectorMaterial
          resolution={4096}
          blur={[200, 100]}
          mixBlur={1}
          mixStrength={50}
          mixContrast={1}
          roughness={0.1}
          depthScale={1.5}
          minDepthThreshold={0.8}
          maxDepthThreshold={1.2}
          color="#101010"
          metalness={0.8}
        />
      </mesh>

    </>
  );
}

export default GalleryScene;