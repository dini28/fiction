import { useState } from 'react';
import { gamesData } from '../../data/gamingNewsData';
import GameCard from './components/GameCard';
import GameDialog from './components/GameDialog';
import './Universe.css';

const Universe = () => {
    const [selectedGame, setSelectedGame] = useState(null);

    return (
        <section className="universe" id="universe" aria-labelledby="games-heading">
            <h2 id="games-heading" className="universe-title">Universe</h2>

            <div className="universe-groups">
                <div className="universe-group universe-group--live">
                    <h3>Playable now</h3>
                    <ul>
                        {gamesData.live.map(game => (
                            <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
                        ))}
                    </ul>
                </div>

                <div className="universe-group universe-group--soon">
                    <h3>In development</h3>
                    <ul>
                        {gamesData.comingSoon.map(game => (
                            <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
                        ))}
                    </ul>
                </div>
            </div>

            {selectedGame && <GameDialog game={selectedGame} onClose={() => setSelectedGame(null)} />}
        </section>
    );
};

export default Universe;
