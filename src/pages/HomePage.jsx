import React from 'react';
import Hero from '../components/Hero';
import VideoSection from '../components/VideoSection';
import GamesSection from '../components/GamesSection';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';

export default function HomePage() {
  return <><Hero /><VideoSection /><GamesSection /><AboutPage /><ContactPage /></>;
}

