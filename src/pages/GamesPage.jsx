import React from 'react';
import { useMemo, useState } from 'react';
import { games } from '../games/games';
import SectionHeading from '../components/SectionHeading';
import { GameCard } from '../components/GamesSection';

export default function GamesPage() {
  const [activeGenre, setActiveGenre] = useState('All games');
  const gameFilters = ['All games', ...games.map(game => game.title)];
  const filteredGames = useMemo(
    () => activeGenre === 'All games' ? games : games.filter(game => game.title === activeGenre),
    [activeGenre]
  );

  return (
    <main className="games-page">
      <SectionHeading
        kicker="THE GAME ARCHIVE"
        title={<>Choose your next <span className="gradient-text">world.</span></>}
        detail="Browse every game by genre, then open its field notes and screenshots."
      />
      <div className="filter-row" role="group" aria-label="Filter games by genre">
        {gameFilters.map(gameName => (
          <button
            className={activeGenre === gameName ? 'filter-chip selected' : 'filter-chip'}
            key={gameName}
            onClick={() => setActiveGenre(gameName)}
            aria-pressed={activeGenre === gameName}
          >
            {gameName}
          </button>
        ))}
      </div>
      <div className="game-grid games-library-grid">
        {filteredGames.map((game, index) => <GameCard game={game} index={index} key={game.slug} />)}
      </div>
    </main>
  );
}
