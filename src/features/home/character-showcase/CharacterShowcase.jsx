import { useEffect, useRef, useState } from 'react';
import { scrollToPosition } from '../../../components/ui/SmoothScroll/scrollLock';
import { characters } from '../../../data/characters';
import './CharacterShowcase.css';

const KEY_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

// Keep in step with the matching media query in CharacterShowcase.css.
// Without it, the section is one screen and the roles are simply buttons.
const SCROLL_QUERY = '(min-height: 600px) and (prefers-reduced-motion: no-preference)';

// Each portrait rests for the first and last 30% of its step and slides in between.
const slideProgress = (value) => {
    const t = Math.min(1, Math.max(0, (value - 0.3) / 0.4));
    return t * t * (3 - 2 * t);
};

const CharacterShowcase = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const imageRefs = useRef([]);
    const tabRefs = useRef([]);
    const champion = characters[activeIndex];

    const getStepLength = () =>
        (sectionRef.current.offsetHeight - stageRef.current.offsetHeight) / (characters.length - 1);

    useEffect(() => {
        const query = window.matchMedia(SCROLL_QUERY);

        const update = () => {
            const images = imageRefs.current;
            if (!query.matches) {
                images.forEach((img) => { img.style.transform = ''; });
                return;
            }

            const { top, bottom } = sectionRef.current.getBoundingClientRect();
            // Portraits waiting below the frame are clipped, so lazy loading would fetch them too late
            if (top < window.innerHeight * 2 && bottom > 0) {
                images.forEach((img) => { img.loading = 'eager'; });
            }

            const last = characters.length - 1;
            const position = Math.min(last, Math.max(0, -top / getStepLength()));
            images.forEach((img, index) => {
                const entering = index === 0 ? 1 : slideProgress(position - (index - 1));
                const leaving = slideProgress(position - index);
                img.style.transform = `translateY(${(1 - entering) * 100 - leaving * 25}%)`;
            });
            setActiveIndex(Math.round(position));
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        query.addEventListener('change', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            query.removeEventListener('change', update);
        };
    }, []);

    const selectChampion = (index) => {
        if (window.matchMedia(SCROLL_QUERY).matches) {
            const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
            scrollToPosition(sectionTop + index * getStepLength());
        } else {
            setActiveIndex(index);
        }
    };

    const handleKeyDown = (e) => {
        const last = characters.length - 1;
        // The focused role, not the active one: scrolling may still be catching up
        const current = tabRefs.current.indexOf(e.target);
        let next;
        if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = last;
        else if (KEY_STEPS[e.key]) next = (current + KEY_STEPS[e.key] + characters.length) % characters.length;
        else return;

        e.preventDefault();
        selectChampion(next);
        tabRefs.current[next].focus({ preventScroll: true });
    };

    return (
        <section
            ref={sectionRef}
            className="champions"
            id="champions"
            aria-labelledby="champions-title"
            style={{ '--champion-color': champion.color }}
        >
            <div className="champions-stage" ref={stageRef}>
                <div className="champions-art" aria-hidden="true">
                    {characters.map((char, index) => (
                        <img
                            key={char.id}
                            ref={(el) => { imageRefs.current[index] = el; }}
                            src={char.image}
                            alt=""
                            className={index === activeIndex ? 'is-active' : ''}
                            loading="lazy"
                            decoding="async"
                        />
                    ))}
                </div>

                <div className="champions-content">
                    <h2 id="champions-title">Choose your champion</h2>

                    <div
                        className="champions-roles"
                        role="tablist"
                        aria-labelledby="champions-title"
                        aria-orientation="vertical"
                        onKeyDown={handleKeyDown}
                    >
                        {characters.map((char, index) => (
                            <button
                                key={char.id}
                                ref={(el) => { tabRefs.current[index] = el; }}
                                type="button"
                                role="tab"
                                id={`champion-tab-${char.id}`}
                                aria-selected={index === activeIndex}
                                aria-controls="champion-story"
                                tabIndex={index === activeIndex ? 0 : -1}
                                onClick={() => selectChampion(index)}
                            >
                                {char.role}
                            </button>
                        ))}
                    </div>

                    <div
                        className="champions-story"
                        id="champion-story"
                        role="tabpanel"
                        aria-labelledby={`champion-tab-${champion.id}`}
                    >
                        <h3>{champion.name} <span>from {champion.title}</span></h3>
                        <p>{champion.desc}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CharacterShowcase;
