import React from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { socials } from '../data/socials';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <a className="footer-brand" href="/#home">
        <span>LUNAR <b>NOVA</b></span>
        <span>INDEPENDENT GAMING Â· EARTH AND BEYOND</span>
      </a>
      <div className="footer-nav">
        <a href="/videos">Videos</a><a href="/games">Games</a><a href="/about">About</a><a href="/contact">Contact</a>
      </div>
      <div className="social-links">
        {socials.map(({ name, href, Icon }) => <a className={`social-${name.toLowerCase()}`} key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}><Icon /></a>)}
      </div>
      <span className="copyright">Â© {new Date().getFullYear()} LUNAR NOVA</span>
      <a className="back-top" href="/#home">BACK TO ORBIT <ArrowOutwardRoundedIcon /></a>
    </footer>
  );
}

