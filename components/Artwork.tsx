'use client';

import { ArtworkProps } from '@/lib/type';
import { useTexture } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

const Artwork = ({ artwork, index, angle, onRotate, totalCount }: ArtworkProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const artworkTexture = useTexture(artwork.image);
  const leftArrowTexture = useTexture('/left.png');
  const rightArrowTexture = useTexture('/right.png');

  // Set color space for artwork texture
  artworkTexture.colorSpace = THREE.SRGBColorSpace;

  const handleClick = (e: any, arrowType: 'left' | 'right') => {
    e.stopPropagation();
    
    if (arrowType === 'left') {
      const newIndex = (index + 1) % totalCount;
      onRotate(-1, newIndex);
    } else {
      const newIndex = (index - 1 + totalCount) % totalCount;
      onRotate(1, newIndex);
    }
  };

  return (
    <group ref={groupRef} rotation={[0, angle, 0]}>
      {/* Border/Frame */}
      <mesh position={[0, 0, -4]}>
        <boxGeometry args={[3.2, 2.2, 0.09]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      {/* Artwork */}
      <mesh position={[0, 0, -4]}>
        <boxGeometry args={[3, 2, 0.1]} />
        <meshStandardMaterial map={artworkTexture} />
      </mesh>

      {/* Left Arrow */}
      
      <mesh
        position={[-1.8, 0, -4]}
        onClick={(e) => handleClick(e, 'left')}
        onPointerOver={() => setHovered('left')}
        onPointerOut={() => setHovered(null)}
      >
        <boxGeometry args={[0.3, 0.3, 0.01]} />
        <meshStandardMaterial
          map={leftArrowTexture}
          transparent
          opacity={hovered === 'left' ? 1 : 0.7}
        />
      </mesh>

      {/* Right Arrow */}
      <mesh
        position={[1.8, 0, -4]}
        onClick={(e) => handleClick(e, 'right')}
        onPointerOver={() => setHovered('right')}
        onPointerOut={() => setHovered(null)}
      >
        <boxGeometry args={[0.3, 0.3, 0.01]} />
        <meshStandardMaterial
          map={rightArrowTexture}
          transparent
          opacity={hovered === 'right' ? 1 : 0.7}
        />
      </mesh>
    </group>
  );
}

export default Artwork;