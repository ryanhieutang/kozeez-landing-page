'use client';
import dynamic from 'next/dynamic';

const MapLoader = dynamic(() => import('./map'), {
  ssr: false,
  loading: () => <div className="text-white">Loading map...</div>,
});

export default MapLoader;