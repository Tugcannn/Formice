import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useTranslation } from 'react-i18next';
import formiceLogo from '../assets/formice.png';
import ScrollDownButton from './ScrollDownButton';

const HeroSection = () => {
    const { t } = useTranslation();
    const [darkOverlayVisible, setDarkOverlayVisible] = useState(true);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const textEls = ['.hero-kicker', '.hero-title', '.hero-desc', '.hero-cta'];

            gsap.set(textEls, { opacity: 0, y: 28 });
            gsap.set('.hero-logo', { opacity: 0, y: 18, scale: 0.98 });

            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            // Dark overlay fade out with logo appearing
            tl.to('.dark-overlay', {
                opacity: 0,
                duration: 1.5,
                ease: 'power2.inOut',
                onComplete: () => setDarkOverlayVisible(false)
            })
            .to('.hero-logo', {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1.2,
                ease: 'power2.out',
            }, '-=0.8')
            .to(textEls, {
                opacity: 1,
                y: 0,
                duration: 0.95,
                stagger: 0.16,
            }, '-=0.5')
            .to(
                '.hero-logo',
                {
                    y: -6,
                    duration: 2.8,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                },
                '>-0.2'
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden py-20"
            style={{
                background:
                    'radial-gradient(circle at 75% 60%, rgba(198,162,90,0.18), rgba(14,17,22,0.95) 55%)',
            }}
        >
            {/* Dark overlay - starts visible */}
            {darkOverlayVisible && (
                <div className="dark-overlay fixed inset-0 bg-[#0E1116] z-50 pointer-events-none" />
            )}

            <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                <div className="relative">
                    <div className="lg:w-2/3">
                        <p className="hero-kicker text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A25A]">{t('hero.kicker')}</p>
                        <h1 className="hero-title mt-6 text-4xl font-extrabold tracking-tight leading-[1.02] text-[#F2F2F2] sm:mt-10 sm:text-5xl lg:text-6xl xl:text-8xl">
                            {t('hero.title')}
                        </h1>
                        <p className="hero-desc max-w-lg mt-5 text-lg font-normal leading-relaxed text-[#B8BCC4] sm:mt-8 sm:text-xl">
                            {t('hero.desc')}
                        </p>
                        <div className="hero-cta relative inline-flex items-center justify-center mt-8 sm:mt-12 group">
                            <div className="absolute transition-all duration-200 rounded-full -inset-px bg-[#02478E] group-hover:shadow-lg group-hover:shadow-[#02478E]/35"></div>
                            <a
                                href="#"
                                title=""
                                className="relative inline-flex items-center justify-center px-8 py-3 text-base font-semibold tracking-wide text-[#F2F2F2] bg-[#02478E] border border-transparent rounded-full"
                                role="button"
                            >
                                {t('hero.cta')}
                            </a>
                        </div>
                    </div>

                    <div className="mt-8 md:absolute md:mt-0 md:top-32 lg:top-12 md:-right-20">
                        <img className="hero-logo w-full max-w-xs mx-auto lg:max-w-lg xl:max-w-2xl drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]" src={formiceLogo} alt="Formice" />
                    </div>
                </div>
            </div>

            <ScrollDownButton label={t('hero.scroll')} colorClassName="text-[#C6A25A]" />
        </section>
    );
};

export default HeroSection;
