import React from 'react';
import { useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import GameDetailPage from './pages/GameDetailPage';
import VideosPage from './pages/VideosPage';
import GamesPage from './pages/GamesPage';

const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#b895ff' } },
  typography: { fontFamily: 'Space Grotesk, sans-serif' }
});

function CurrentPage({ path }) {
  if (path === '/videos') return <VideosPage />;
  if (path === '/games') return <GamesPage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/contact') return <ContactPage />;
  if (path.startsWith('/games/')) return <GameDetailPage slug={decodeURIComponent(path.slice('/games/'.length))} />;
  return <HomePage />;
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <div className="app-shell">
        <SiteHeader />
        <CurrentPage path={path} />
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}

