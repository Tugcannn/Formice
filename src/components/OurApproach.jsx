import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './Header';
import Footer from './Footer';
import image5 from '../../images/image5.png';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const OurApproach = () => {
    const { t } = useTranslation();
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Image Animation
            gsap.fromTo(".approach-hero-img",
                { opacity: 0, scale: 1.1 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power2.out"
                }
            );

            // Title Animation (after image starts)
            gsap.fromTo(
                ".approach-hero-left",
                { x: -80, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.6,
                    ease: "power4.out",
                }
            );

            gsap.fromTo(
                ".approach-hero-divider",
                { scaleY: 0, transformOrigin: 'center' },
                {
                    scaleY: 1,
                    duration: 0.8,
                    delay: 0.8,
                    ease: "power2.out",
                }
            );

            gsap.fromTo(
                ".approach-hero-word",
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.85,
                    stagger: 0.18,
                    ease: "power3.out",
                }
            );

            // Section Content Animations on Scroll
            gsap.utils.toArray('.approach-item').forEach((item) => {
                gsap.fromTo(item,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            });
        });

        return () => ctx.revert();
    }, []);

    const steps = [
        {
            id: '01',
            title: t('approach.steps.s1Title'),
            desc: t('approach.steps.s1Desc'),
        },
        {
            id: '02',
            title: t('approach.steps.s2Title'),
            desc: t('approach.steps.s2Desc'),
        },
        {
            id: '03',
            title: t('approach.steps.s3Title'),
            desc: t('approach.steps.s3Desc'),
        },
        {
            id: '04',
            title: t('approach.steps.s4Title'),
            desc: t('approach.steps.s4Desc'),
        },
    ];

    return (
    <div className="approach-page bg-[#F7F7F5] min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[66vh] sm:h-[66vh] w-full overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src={image5}
                        alt={t('nav.approach')}
                        className="approach-hero-img w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#0E1116]/60"></div>
                </div>

                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl w-full flex flex-col items-center sm:items-start">
                    <div className="flex items-center space-x-6 sm:space-x-12 text-white text-center sm:text-left">
                        <div className="text-right approach-hero-left">
                            <h1 className="text-6xl sm:text-8xl lg:text-[9rem] font-extrabold text-[#F2F2F2] tracking-tight leading-none uppercase">
                                {t('approach.hero.titleLeft')}
                                <br />
                                {t('approach.hero.titleRight')}
                            </h1>
                        </div>

                        <div className="w-1.5 sm:w-2.5 h-36 sm:h-56 lg:h-64 bg-white approach-hero-divider origin-center"></div>

                        <div className="flex flex-col justify-center">
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-light text-[#F2F2F2] tracking-[0.15em] uppercase leading-tight">
                                {t('approach.hero.words.first')}
                            </h2>
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-bold text-[#C6A25A] tracking-[0.15em] uppercase leading-tight">
                                {t('approach.hero.words.second')}
                            </h2>
                            <h2 className="approach-hero-word text-3xl sm:text-5xl lg:text-6xl font-light text-[#F2F2F2] tracking-[0.15em] uppercase leading-tight">
                                {t('approach.hero.words.third')}
                            </h2>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <main className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24 items-start">
                    <div className="sticky top-24">
                        <h2 className="text-4xl font-extrabold tracking-tight leading-[1.06] text-[#0E1116]">
                            {t('approach.introTitle')} <br />
                            <span className="text-[#C6A25A]">{t('approach.introAccent')}</span>
                        </h2>
                        <p className="mt-6 text-lg text-[#4B5563] leading-relaxed">
                            {t('approach.introBody')}
                        </p>
                    </div>

                    <div className="space-y-20">
                        {steps.map((step) => (
                            <div key={step.id} className="approach-item">
                                <div className="text-[#C6A25A] font-semibold tracking-wide text-sm mb-3">/ {step.id}</div>
                                <h3 className="text-3xl font-bold tracking-tight text-[#0E1116] mb-4">{step.title}</h3>
                                <p className="text-[#4B5563] text-lg leading-relaxed">
                                    {step.desc}
                                </p>
                                <div className="mt-8 w-12 h-px bg-black/10"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OurApproach;
