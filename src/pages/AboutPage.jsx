import React from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

export default function AboutPage() {
  return (
    <section className="about-section" id="about">
      <div className="about-orbit" aria-hidden="true">
        <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-glow" />
        <img src="/branding/Lunar%20Nova%20black%20on%20white.png" alt="Lunar Nova skull and star emblem" />
        <span className="orbit-caption">THE HOME PLANET</span>
      </div>
      <div className="about-copy">
        <div className="section-kicker"><span /> MISSION LOG / 001</div>
        <h2>Curiosity is<br />the <span className="gradient-text">whole point.</span></h2>
        <p className="about-lead">Hey, Iâ€™m Lunar Nova. I play the games that make me stop and say, <i>â€œwait, what is this?â€</i></p>
        <p>From quiet backroads to beautifully weird indie worlds, this channel follows the fun wherever it leads. No tier lists. No genre loyalty. Just good games, curious detours, and the occasional spectacular crash.</p>
        <a className="text-link" href="https://www.youtube.com/@lunarnova_io" target="_blank" rel="noreferrer">COME ALONG FOR THE RIDE <ArrowOutwardRoundedIcon /></a>
      </div>
      <div className="about-stamp">NO MAP<br />REQUIRED <StarRoundedIcon className="about-stamp-star" /></div>
    </section>
  );
}

