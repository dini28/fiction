import { useCallback, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause, faPlay } from '@fortawesome/free-solid-svg-icons';
import { characters } from '../../../data/characters';
import HeroVideo from './HeroVideo';
import './Hero.css';

const DEFAULT_CHAMPION_ID = 2;

// Visitors who ask for less motion or less data keep the still artwork
const allowsVideo = () =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;

const Hero = () => {
    const [hasVideo] = useState(allowsVideo);
    const [isVideoReady, setIsVideoReady] = useState(false);
    const [hasPlayed, setHasPlayed] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    // Champion art fills the hero until the video plays; after that, only the selected champion covers it
    const activeId = selectedId ?? (isVideoReady ? null : DEFAULT_CHAMPION_ID);

    const handleVideoReady = useCallback(() => {
        setIsVideoReady(true);
        setHasPlayed(true);
    }, []);
    const togglePaused = () => {
        setIsVideoReady(false);
        setIsPaused(!isPaused);
    };
    const clearSelection = () => setSelectedId(null);

    return (
        <section className={`champion-hero ${isVideoReady ? 'has-video' : ''}`} aria-labelledby="hero-title">
            {hasVideo && <HeroVideo isVisible={isVideoReady} isPaused={isPaused} onReady={handleVideoReady} />}

            <div
                className="champion-hero-roster"
                role="group"
                aria-label="Champions"
                onMouseLeave={clearSelection}
                onBlur={clearSelection}
            >
                {characters.map((champion) => {
                    const isActive = champion.id === activeId;
                    return (
                        <button
                            key={champion.id}
                            type="button"
                            className={`champion-slice ${isActive ? 'is-active' : ''}`}
                            aria-pressed={isActive}
                            aria-label={`${champion.name}, ${champion.title}`}
                            onMouseEnter={() => setSelectedId(champion.id)}
                            onFocus={() => setSelectedId(champion.id)}
                            onClick={() => setSelectedId(champion.id)}
                        >
                            <span className="champion-slice-art">
                                <img
                                    src={champion.image}
                                    alt=""
                                    fetchPriority={champion.id === DEFAULT_CHAMPION_ID ? 'high' : 'auto'}
                                />
                            </span>
                            <span className="champion-slice-label">
                                <span className="champion-slice-name">{champion.name}</span>
                                <span className="champion-slice-game">{champion.title}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {hasPlayed && (
                <button
                    type="button"
                    className="champion-hero-toggle"
                    aria-label={isPaused ? 'Play background video' : 'Pause background video'}
                    onClick={togglePaused}
                >
                    <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
                </button>
            )}

            <div className="champion-hero-content">
                <h1 id="hero-title" className="champion-hero-title">
                    <span>Fiction</span> <span>Champions</span>
                </h1>
                <div className="champion-hero-aside">
                    <p>Original worlds, competitive seasons, and the squad that plays them. Built by Fiction Games.</p>
                    <div className="champion-hero-actions">
                        <a href="#community" className="champion-hero-btn champion-hero-btn--primary">Join the squad</a>
                        <a href="#universe" className="champion-hero-btn">See the games</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
