'use client';

import { useParallax } from '@/hooks/useParallax';

import FadeInWrapper from './FadeInWrapper';
import HeroBackground from './HeroBackground';
import HeroContent from './HeroContent';
import ScrollIndicator from './scroll-indicator';

export default function HeroSection() {
    const contentRef = useParallax<HTMLDivElement>(0.2);

    return (
        <section className='relative h-screen overflow-hidden'>
            <HeroBackground />

            {/* Main Content */}
            <div className='relative z-10 flex h-full items-center justify-center px-4'>
                <div
                    ref={contentRef}
                    className='hero-parallax-content max-w-4xl text-white'
                    style={{
                        transform: 'translateY(var(--parallax-y, 0px))'
                    }}>
                    <FadeInWrapper>
                        <HeroContent />
                    </FadeInWrapper>
                </div>
            </div>
            <div className='absolute bottom-34 left-1/2 -translate-x-1/2'>
                <ScrollIndicator />
            </div>
        </section>
    );
}
