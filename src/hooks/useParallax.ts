'use client';

import { useEffect, useRef } from 'react';

// Devices with a mouse scroll in step with JavaScript, so the effect is smooth there.
// Phones scroll on a separate thread and repaint late, which made the hero stutter
// and left stale lines behind the moving buttons. They get a still hero instead.
const PARALLAX_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/**
 * Sets the CSS variable `--parallax-y` on the returned ref to `scrollY * factor`.
 * Writes straight to the element once per frame, so scrolling never re-renders React.
 */
export function useParallax<T extends HTMLElement>(factor: number) {
    const ref = useRef<T | null>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const query = window.matchMedia(PARALLAX_QUERY);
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
