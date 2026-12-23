import { useEffect, useRef, useState } from 'react';

const VIDEO_ID = 'fvbEnWLRo1s';
const PLAYER_ORIGIN = 'https://www.youtube-nocookie.com';
const PLAYER_URL = `${PLAYER_ORIGIN}/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&rel=0&playsinline=1&enablejsapi=1`;
const PLAYING = 1;
// YouTube shows its title and controls for the first seconds after starting or resuming
const PLAYER_UI_SECONDS = 4;

/** Muted background video. Calls onReady once footage is really playing. */
const HeroVideo = ({ isVisible, isPaused, onReady }) => {
    const iframeRef = useRef(null);
    const [canLoad, setCanLoad] = useState(false);

    // Let the page finish loading before fetching the player
    useEffect(() => {
        const load = () => setCanLoad(true);
        if (document.readyState === 'complete') {
            const timer = setTimeout(load, 0);
            return () => clearTimeout(timer);
        }
        window.addEventListener('load', load);
        return () => window.removeEventListener('load', load);
    }, []);

    useEffect(() => {
        if (!canLoad || isPaused) return undefined;

        let state = null;
        let time = 0;
        let startTime = null;

        // The player only reports its status after it has been asked to
        const subscribe = setInterval(() => {
            iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), PLAYER_ORIGIN);
        }, 500);

        const handleMessage = (event) => {
            if (event.source !== iframeRef.current?.contentWindow || typeof event.data !== 'string') return;
            let info;
            try {
                ({ info } = JSON.parse(event.data));
            } catch {
                return;
            }
            clearInterval(subscribe);
            state = info?.playerState ?? state;
            time = info?.currentTime ?? time;
            if (state !== PLAYING) return;
            // A loop back to the beginning restarts the count
            if (startTime === null || time < startTime) startTime = time;
            if (time - startTime >= PLAYER_UI_SECONDS) {
                window.removeEventListener('message', handleMessage);
                onReady();
            }
        };

        window.addEventListener('message', handleMessage);
        return () => {
            clearInterval(subscribe);
            window.removeEventListener('message', handleMessage);
        };
    }, [canLoad, isPaused, onReady]);

    useEffect(() => {
        const func = isPaused ? 'pauseVideo' : 'playVideo';
        iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), PLAYER_ORIGIN);
    }, [isPaused]);

    return (
        <div className={`champion-hero-video ${isVisible ? 'is-visible' : ''}`} aria-hidden="true">
            {canLoad && (
                <iframe
                    ref={iframeRef}
                    src={PLAYER_URL}
                    title="Background video"
                    allow="autoplay; encrypted-media"
                    referrerPolicy="strict-origin-when-cross-origin"
                    tabIndex={-1}
                />
            )}
        </div>
    );
};

export default HeroVideo;
