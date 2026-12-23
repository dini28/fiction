const GameCard = ({ game, onSelect }) => (
    <li>
        <button type="button" className="game-tile" aria-haspopup="dialog" onClick={() => onSelect(game)}>
            <span className="game-tile-media">
                <img src={game.image} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="game-tile-name">{game.name}</span>
            <span className="game-tile-detail">{game.genre ?? `Release: ${game.releaseDate}`}</span>
            <span className="game-tile-detail game-tile-platforms">{game.platforms.join(', ')}</span>
        </button>
    </li>
);

export default GameCard;
