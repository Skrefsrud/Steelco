'use client';

import { useEffect, useRef } from 'react';

// Fallback only. Browsers with CSS scroll-driven animations run the hero parallax
// from globals.css, in step with the scroll and without JavaScript.
//
// Without that support, devices with a mouse scroll in step with JavaScript, so the
// effect is smooth there. Phones scroll on a separate thread and repaint late, which
// made the hero stutter and left stale lines behind the moving buttons, so older
// phones get a still hero instead.
const FALLBACK_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/**
 * Sets the CSS variable `--parallax-y` on the returned ref to `scrollY * factor`.
 * Writes straight to the element once per frame, so scrolling never re-renders React.
 */
export function useParallax<T extends HTMLElement>(factor: number) {
    const ref = useRef<T | null>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        if (CSS.supports('animation-timeline: scroll()')) return;

        const query = window.matchMedia(FALLBACK_QUERY);
        let frame = 0;

        const apply = () => {
            frame = 0;
            element.style.setProperty('--parallax-y', `${window.scrollY * factor}px`);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(apply);
        };
        const stop = () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
            frame = 0;
            element.style.removeProperty('--parallax-y');
        };
        const sync = () => {
            stop();
            if (query.matches) {
                window.addEventListener('scroll', onScroll, { passive: true });
                apply();
            }
        };

        sync();
        query.addEventListener('change', sync);

        return () => {
            query.removeEventListener('change', sync);
            stop();
        };
    }, [factor]);

    return ref;
}
