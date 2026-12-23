import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { characters } from '../../../data/characters';
import { useScrollLock } from '../../../components/ui/SmoothScroll/scrollLock';

const GameDialog = ({ game, onClose }) => {
    const dialogRef = useRef(null);
    const champion = characters.find(character => character.id === game.championId);

    useScrollLock(true);

    // Mounted only while a game is selected. showModal traps focus, and closing before
    // the element is removed hands focus back to the card that opened it.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const handleCancel = (e) => {
        e.preventDefault();
        onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            className="game-dialog"
            aria-labelledby="game-dialog-title"
            onCancel={handleCancel}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            data-lenis-prevent
        >
            <div className="game-dialog-panel">
                <button type="button" className="game-dialog-close" onClick={onClose} aria-label="Close game details">
                    <FontAwesomeIcon icon={faXmark} />
                </button>

                <img src={game.image} alt="" className="game-dialog-art" />

                <div className="game-dialog-body">
                    <h2 id="game-dialog-title">{game.name}</h2>
                    <p className="game-dialog-desc">{game.description}</p>

                    <dl className="game-dialog-facts">
                        {game.genre && (
                            <div>
                                <dt>Genre</dt>
                                <dd>{game.genre}</dd>
                            </div>
                        )}
                        <div>
                            <dt>Platforms</dt>
                            <dd>{game.platforms.join(', ')}</dd>
                        </div>
                        <div>
                            <dt>{game.releaseDate ? 'Release' : 'Status'}</dt>
                            <dd>{game.releaseDate ?? 'Playable now'}</dd>
                        </div>
                    </dl>

                    {champion && (
                        <div className="game-dialog-champion">
                            <img src={champion.image} alt="" />
                            <div>
                                <h3>{champion.name}</h3>
                                <p>{champion.desc}</p>
                            </div>
                        </div>
                    )}

                    {game.hasCollectibles && (
                        <Link
                            to="/armory?category=collectibles"
                            state={{ scrollTo: 'shop' }}
                            className="game-dialog-link"
                        >
                            Shop collectibles
                        </Link>
                    )}
                </div>
            </div>
        </dialog>
    );
};

export default GameDialog;
