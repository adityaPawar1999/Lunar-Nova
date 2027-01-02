import React from 'react';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowRightAltRoundedIcon from '@mui/icons-material/ArrowRightAltRounded';
import { games } from '../games/games';

export default function GameDetailPage({ slug }) {
  const game = games.find(item => item.slug === slug);

  if (!game) {
    return (
      <main className="game-detail-page">
        <div className="game-not-found">
          <div className="section-kicker"><span /> UNKNOWN SECTOR</div>
          <h1>That world isnâ€™t on the map.</h1>
          <a className="text-link" href="/games"><ArrowBackRoundedIcon /> BACK TO ALL GAMES</a>
        </div>
      </main>
    );
  }

  return (
    <main className="game-detail-page">
      <div className="game-detail-top"><a className="text-link" href="/games"><ArrowBackRoundedIcon /> BACK TO ALL GAMES</a><span className="game-detail-coordinate">LUNAR NOVA / GAME FILE</span></div>
      <section className="game-detail-intro">
        <div className="section-kicker"><span /> {game.genre.toUpperCase()} / FIELD NOTE</div>
        <h1>{game.title}</h1><p>{game.description}</p>
      </section>
      <div className="game-gallery">
        {game.images.map((image, index) => <figure key={image}><img src={image} alt={`${game.title} gallery image ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} /><figcaption>IMAGE 0{index + 1} <span>Â·</span> {game.title.toUpperCase()}</figcaption></figure>)}
      </div>
      <div className="game-detail-end"><span>END OF FIELD NOTE</span><a href="/games">EXPLORE MORE GAMES <ArrowRightAltRoundedIcon /></a></div>
    </main>
  );
}

