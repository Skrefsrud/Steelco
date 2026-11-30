'use client';

import Image from 'next/image';

import { useParallax } from '@/hooks/useParallax';

export default function HeroBackground() {
    const imageRef = useParallax<HTMLImageElement>(0.5);

    return (
        <div className='absolute inset-0 overflow-hidden'>
            <Image
                ref={imageRef}
                alt='Hero background'
                src='/hero_image.JPG?height=1080&width=1920'
                fill
                priority
                sizes='100vw'
                className='hero-background-image hero-parallax-image object-cover blur-[2px]'
                style={{
                    transform: 'translateY(var(--parallax-y, 0px)) scale(var(--hero-image-scale, 1.2))'
                }}
            />
            {/* Dark overlay. The blur sits on the image itself, which is far cheaper than a backdrop filter. */}
            <div className='absolute inset-0 bg-black/50' />
        </div>
    );
}
