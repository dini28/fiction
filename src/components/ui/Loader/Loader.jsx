import { useEffect, useRef, useState } from 'react';
// Inlined so the logo is there from the first frame
import logo from '../../../assets/branding/logo-ribbon.svg?inline';
import './Loader.css';

const MIN_TIME = 600; // Long enough not to flash on a fast connection
const MAX_TIME = 3000; // A slow image or video never holds the page back
const FADE_TIME = 300; // Matches the transition in Loader.css

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const pageReady = () => Promise.all([
    document.fonts.ready,
    document.readyState === 'complete'
        || new Promise((resolve) => window.addEventListener('load', resolve, { once: true })),
]);

const Loader = ({ onComplete }) => {
    const [isLeaving, setIsLeaving] = useState(false);
    const onCompleteRef = useRef(onComplete);

    useEffect(() => {
        let isCancelled = false;

        const run = async () => {
            await Promise.all([wait(MIN_TIME), Promise.race([pageReady(), wait(MAX_TIME)])]);
            if (isCancelled) return;
            setIsLeaving(true);
            await wait(FADE_TIME);
            if (!isCancelled) onCompleteRef.current?.();
        };

        run();
        return () => { isCancelled = true; };
    }, []);

    return (
        <div className={`loader ${isLeaving ? 'is-leaving' : ''}`} role="status">
            <span className="visually-hidden">Loading Fiction</span>
            <img src={logo} alt="" width="120" height="120" />
            <div className="loader-bar" />
        </div>
    );
};

export default Loader;
