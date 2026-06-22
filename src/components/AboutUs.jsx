import React, { useEffect, useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import image6 from '../../images/image6.png';
import { useTranslation } from 'react-i18next';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const AboutUs = () => {
    const { t } = useTranslation();
    const heroRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // Hero Image Animation
            gsap.fromTo(
                '.approach-hero-img',
                { opacity: 0, scale: 1.1 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: 'power2.out',
                }
            );

            // Title Animation (after image starts)
            gsap.fromTo(
                '.approach-hero-left',
                { x: -80, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.6,
                    ease: 'power4.out',
                }
            );

            gsap.fromTo(
                '.approach-hero-divider',
                { scaleY: 0, transformOrigin: 'center' },
                {
                    scaleY: 1,
                    duration: 0.8,
                    delay: 0.8,
                    ease: 'power2.out',
                }
            );

            gsap.fromTo(
                '.approach-hero-word',
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.85,
                    stagger: 0.18,
                    ease: 'power3.out',
                }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="about-page">
            <Header />

            <section
                ref={heroRef}
                className="relative h-[66vh] sm:h-[66vh] w-full overflow-hidden flex items-center justify-center"
                style={{
                    background:
                        'radial-gradient(circle at 75% 60%, rgba(198,162,90,0.18), rgba(14,17,22,0.95) 55%)',
                }}
            >
                <div className="absolute inset-0 z-0">
                    <img
                        src={image6}
                        alt={t('nav.about')}
                        className="approach-hero-img w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#0E1116]/60" />
                </div>

                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl w-full flex flex-col items-center sm:items-start">
                    <div className="flex items-center space-x-6 sm:space-x-12 text-center sm:text-left">
                        <div className="text-right approach-hero-left">
                            <h1 className="text-6xl sm:text-8xl lg:text-[9rem] font-extrabold text-[#F2F2F2] tracking-tight leading-none uppercase">
                                {t('about.hero.titleLeft')}
                                <br />
                                {t('about.hero.titleRight')}
                            </h1>
                        </div>

                        <div className="w-1.5 sm:w-2.5 h-36 sm:h-56 lg:h-64 bg-white/75 approach-hero-divider origin-center" />

                        <div className="flex flex-col justify-center">
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-light text-[#F2F2F2] tracking-[0.15em] uppercase leading-tight">
                                {t('about.hero.words.first')}
                            </h2>
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-bold text-[#C6A25A] tracking-[0.15em] uppercase leading-tight">
                                {t('about.hero.words.second')}
                            </h2>
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-light text-[#F2F2F2] tracking-[0.15em] uppercase leading-tight">
                                {t('about.hero.words.third')}
                            </h2>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full py-12 md:py-24 bg-[#F7F7F5]">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        <div className="relative flex justify-center">
                            <img
                                alt="Formice — our story"
                                loading="lazy"
                                width="500"
                                height="600"
                                decoding="async"
                                data-nimg="1"
                                className="w-full max-w-lg h-auto rounded-2xl shadow-2xl object-cover"
                                src="https://landinggo.com/assets/img/stock/team/team-pexels-1080x1618.webp"
                            />
                            <div className="absolute -bottom-6 -right-2 bg-white/80 backdrop-blur-sm border border-black/10 text-[#0E1116] rounded-xl p-4 shadow-lg">
                                <div className="flex items-center gap-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-users h-6 w-6"
                                    >
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                    <div>
                    <div className="font-semibold text-lg tracking-tight">{t('about.badgeTitle')}</div>
                    <div className="text-sm text-[#4B5563]">{t('about.badgeSubtitle')}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-8 text-center lg:text-left">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0E1116]">
                {t('about.storyTitle')}
                            </h2>
                            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t('about.storyP1')}
                            </p>
                            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t('about.storyP2')}
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                        strokeLinejoin="round" className="lucide lucide-heart h-8 w-8 text-[#C6A25A] flex-shrink-0 mt-1">
                                        <path
                                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z">
                                        </path>
                                    </svg>
                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight text-[#0E1116]">{t('about.bullets.b1Title')}</h3>
                                        <p className="text-[#4B5563]">
                                            {t('about.bullets.b1Desc')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                        strokeLinejoin="round" className="lucide lucide-award h-8 w-8 text-[#C6A25A] flex-shrink-0 mt-1">
                                        <path
                                            d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526">
                                        </path>
                                        <circle cx="12" cy="8" r="6"></circle>
                                    </svg>
                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight text-[#0E1116]">{t('about.bullets.b2Title')}</h3>
                                        <p className="text-[#4B5563]">
                                            {t('about.bullets.b2Desc')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                        strokeLinejoin="round" className="lucide lucide-leaf h-8 w-8 text-[#C6A25A] flex-shrink-0 mt-1">
                                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                                    </svg>
                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight text-[#0E1116]">{t('about.bullets.b3Title')}</h3>
                                        <p className="text-[#4B5563]">
                                            {t('about.bullets.b3Desc')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default AboutUs;
