import React from 'react';
import { useEffect, useState } from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { games } from '../games/games';
import { socials } from '../data/socials';

const imageRounds = Array.from(
  { length: Math.max(...games.map(game => game.images.length)) },
  (_, imageIndex) => games.flatMap(game => game.images[imageIndex] ? [game.images[imageIndex]] : [])
);
const heroImages = imageRounds.flat();

export default function Hero() {
  const [heroSlide, setHeroSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setHeroSlide(current => (current + 1) % heroImages.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <div key={heroSlide} className="hero-art" style={{ '--hero-image': `url("${heroImages[heroSlide]}")` }} aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="eyebrow"><span className="live-dot" /> INDEPENDENT GAMING CHANNEL <span className="eyebrow-line" /> EST. ON EARTH</div>
        <h1>LUNAR<br /><span>NOVA</span><sup>Â®</sup></h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-tagline">No single genre.<br /><em>No limits.</em></p>
            <a className="button button-lilac" href="https://www.youtube.com/@lunarnova_io" target="_blank" rel="noreferrer">
              <PlayArrowRoundedIcon /> Watch on YouTube <ArrowOutwardRoundedIcon className="button-arrow" />
            </a>
          </div>
          <div className="hero-aside"><span className="aside-spark">âœ³</span><span>PRESS START<br />TO GET LOST</span><span className="aside-coords">19Â° 43' 12.0" N<br />OFF THE MAP</span></div>
        </div>
      </div>
      <div className="hero-socials"><span>FIND US OUT THERE</span><div>{socials.map(({ name, href, Icon }) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`}><Icon /></a>)}</div></div>
      <a className="scroll-cue" href="#videos"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
      <div className="hero-counter">{String(heroSlide + 1).padStart(2, '0')} <span>/</span> {String(heroImages.length).padStart(2, '0')}</div>
    </section>
  );
}

