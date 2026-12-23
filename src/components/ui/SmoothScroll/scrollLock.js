import { useEffect } from 'react';

let lenisInstance = null;

export const registerLenis = (lenis) => {
    lenisInstance = lenis;
    return () => {
        if (lenisInstance === lenis) lenisInstance = null;
    };
};

const HEADER_HEIGHT = 76;

/** Scrolls to a distance from the top of the page. */
export const scrollToPosition = (top) => {
    if (lenisInstance) lenisInstance.scrollTo(top);
    else window.scrollTo({ top });
};

/** Scrolls to a section, stopping just below the sticky header. */
export const scrollToElement = (element, { instant = false } = {}) => {
    if (lenisInstance) {
        const immediate = instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        lenisInstance.resize();
        lenisInstance.scrollTo(element.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT, { immediate });
    } else {
        element.scrollIntoView();
    }
};

// Scrollable children of a locked overlay need `data-lenis-prevent` to keep native scrolling.
export const useScrollLock = (locked) => {
    useEffect(() => {
        const lenis = lenisInstance;
        if (!locked || !lenis) return;
        lenis.stop();
        return () => lenis.start();
    }, [locked]);
};
