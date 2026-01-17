'use client';

import ArtworkInfo from '@/components/ArtworkInfo';
import ArtworkModal from '@/components/ArtworkModal';
import ControlsGuide from '@/components/ControlsGuide';
import Header from '@/components/Header';
import LoadingScreen from '@/components/LoadingScreen';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Gallery = dynamic(() => import('@/components/Gallery'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

const Home = () => {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Header />
      <Suspense fallback={<LoadingScreen />}>
        <Gallery />
      </Suspense>
      <ArtworkInfo />
      <ControlsGuide />
      <ArtworkModal />
    </main>
  );
}

export default Home;
