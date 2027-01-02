import React from 'react';
import { useState } from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const currentPath = window.location.pathname;
  const links = [['Home', '/#home'], ['Videos', '/videos'], ['Games', '/games'], ['About', '/about'], ['Contact', '/contact']];

  return (
    <header className="site-header">
      <a className="brand" href="/#home" aria-label="Lunar Nova home">
        <img src="/branding/Lunar%20Nova%20black%20on%20white.png" alt="" />
        <span>LUNAR <b>NOVA</b><i>Â®</i></span>
      </a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([name, href]) => {
          const active = href === '/#home'
            ? currentPath === '/'
            : href === '/games'
              ? currentPath === '/games' || currentPath.startsWith('/games/')
              : currentPath === href;
          return <a key={name} href={href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</a>;
        })}
        <a className="nav-yt" href="https://www.youtube.com/@lunarnova_io" target="_blank" rel="noreferrer">
          Subscribe <ArrowOutwardRoundedIcon fontSize="small" />
        </a>
      </nav>
      <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
      </button>
    </header>
  );
}

