import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollDownButton from './ScrollDownButton';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
    const { t } = useTranslation();

    useEffect(() => {
        // Animate header
        gsap.fromTo(
            ".features-header",
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".features-header",
                    start: "top 80%",
                }
            }
        );

        // Animate cards with stagger
        gsap.fromTo(
            ".features-card",
            { opacity: 0, y: 50, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".features-grid",
                    start: "top 80%",
                }
            }
        );
    }, []);

    return (
    <section className="relative min-h-screen py-12 bg-[#F7F7F5] sm:py-16 lg:py-20 flex items-center">
            <div className="w-full px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="text-center features-header">
                    <h2 className="text-3xl font-extrabold tracking-tight leading-tight text-[#0E1116] sm:text-4xl xl:text-5xl">
                        {t('features.title')}
                    </h2>
                    <p className="mt-3 text-lg font-semibold tracking-tight text-[#0E1116]">
                        {t('features.subtitle')}
                    </p>
                    <p className="mt-6 text-base leading-relaxed text-[#4B5563] max-w-3xl mx-auto">
                        {t('features.desc')}
                    </p>
                </div>

                <div className="features-grid grid grid-cols-1 mt-10 text-left sm:mt-16 sm:grid-cols-2 sm:gap-x-12 gap-y-12 lg:grid-cols-4 lg:gap-8 xl:mt-20">
                    <div className="features-card p-10 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-sm hover:border-[#C6A25A] transition-colors">
                        <div className="text-5xl font-black text-[#C6A25A] leading-none">M</div>
                        <h3 className="mt-8 text-xl font-bold tracking-tight text-[#0E1116]">{t('features.cards.mTitle')}</h3>
                        <div className="mt-4 h-px w-12 bg-gradient-to-r from-[#C6A25A] to-transparent" />
                        <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                            {t('features.cards.mDesc')}
                        </p>
                    </div>

                    <div className="features-card p-10 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-sm hover:border-[#C6A25A] transition-colors">
                        <div className="text-5xl font-black text-[#C6A25A] leading-none">I</div>
                        <h3 className="mt-8 text-xl font-bold tracking-tight text-[#0E1116]">{t('features.cards.iTitle')}</h3>
                        <div className="mt-4 h-px w-12 bg-gradient-to-r from-[#C6A25A] to-transparent" />
                        <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                            {t('features.cards.iDesc')}
                        </p>
                    </div>

                    <div className="features-card p-10 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-sm hover:border-[#C6A25A] transition-colors">
                        <div className="text-5xl font-black text-[#C6A25A] leading-none">C</div>
                        <h3 className="mt-8 text-xl font-bold tracking-tight text-[#0E1116]">{t('features.cards.cTitle')}</h3>
                        <div className="mt-4 h-px w-12 bg-gradient-to-r from-[#C6A25A] to-transparent" />
                        <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                            {t('features.cards.cDesc')}
                        </p>
                    </div>

                    <div className="features-card p-10 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-sm hover:border-[#C6A25A] transition-colors">
                        <div className="text-5xl font-black text-[#C6A25A] leading-none">E</div>
                        <h3 className="mt-8 text-xl font-bold tracking-tight text-[#0E1116]">{t('features.cards.eTitle')}</h3>
                        <div className="mt-4 h-px w-12 bg-gradient-to-r from-[#C6A25A] to-transparent" />
                        <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                            {t('features.cards.eDesc')}
                        </p>
                    </div>
                </div>
            </div>

            <ScrollDownButton label={t('common.next')} colorClassName="text-[#C6A25A]" />
        </section>
    );
};

export default Features;
