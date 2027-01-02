import React from 'react';
import { useMemo, useState } from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowRightAltRoundedIcon from '@mui/icons-material/ArrowRightAltRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { games } from '../games/games';
import SectionHeading from './SectionHeading';

export function GameCard({ game, index }) {
  return (
    <a className="game-card" href={`/games/${game.slug}`}>
      <div className="game-image">
        <img src={game.images[0]} alt={`${game.title} world`} loading="lazy" />
        <ArrowOutwardRoundedIcon className="game-cross" />
      </div>
      <div className="game-details">
        <div><span className="game-genre">{game.genre}</span><h3>{game.title}</h3><p>{game.note}</p></div>
        <StarRoundedIcon className="game-star" />
      </div>
    </a>
  );
}

export default function GamesSection() {
  const [active, setActive] = useState('All games');
  const gameFilters = ['All games', ...games.map(game => game.title)];
  const filtered = useMemo(() => active === 'All games' ? games : games.filter(game => game.title === active), [active]);
  const visibleGames = filtered.slice(0, 6);

  return (
    <section className="section games-section" id="games">
      <SectionHeading kicker="THE CURRENT SAVE FILE" title={<>A little bit of <span className="gradient-text">everything.</span></>} detail="Genre-hopping is kind of our thing. Pick a portal." />
      <div className="filter-row" role="group" aria-label="Filter games by genre">
        {gameFilters.map(gameName => <button className={active === gameName ? 'filter-chip selected' : 'filter-chip'} key={gameName} onClick={() => setActive(gameName)} aria-pressed={active === gameName}>{gameName}</button>)}
      </div>
      <div className="game-grid">{visibleGames.map((game, index) => <GameCard game={game} index={index} key={game.slug} />)}</div>
      <a className="show-more-games" href="/games">SHOW MORE GAMES <ArrowRightAltRoundedIcon /></a>
    </section>
  );
}

