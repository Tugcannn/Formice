import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollDownButton from './ScrollDownButton';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const SolutionsSection = () => {
    const { t } = useTranslation();
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title Animation
            gsap.fromTo(".solutions-title",
                { opacity: 0, y: -20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".solutions-title",
                        start: "top 80%",
                    }
                }
            );

            // Columns Animation
            gsap.fromTo(".solution-col",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: ".solutions-grid",
                        start: "top 75%",
                    }
                }
            );

            // Button Animation
            gsap.fromTo(".solutions-btn",
                { opacity: 0, scale: 0.9 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    delay: 0.5,
                    scrollTrigger: {
                        trigger: ".solutions-btn",
                        start: "top 90%",
                    }
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
    <section className="relative min-h-screen bg-[#F7F7F5] border-t border-black/10 flex items-center py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">

                {/* Section Title */}
                <h2 className="solutions-title text-5xl sm:text-6xl lg:text-7xl font-light tracking-widest mb-20">
                    <span className="text-[#0E1116] font-medium">{t('solutions.sectionTitleLeft')}</span> <span className="text-[#C6A25A] font-bold">{t('solutions.sectionTitleAccent')}</span>
                </h2>

                {/* Solutions Grid */}
                <div className="solutions-grid grid grid-cols-1 md:grid-cols-3 gap-0 relative mb-16">

                    {/* Column 1 */}
            <div className="solution-col p-8 md:border-r border-[#C6A25A]/30">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase mb-6 flex flex-col items-center">
                            <span className="text-[#C6A25A]">{t('solutions.section.inPersonTitle1')}</span>
                            <span className="text-[#C6A25A]/70 font-medium">{t('solutions.section.inPersonTitle2')}</span>
                        </h3>
                        <p className="text-[#4B5563] text-xl sm:text-2xl leading-relaxed max-w-[280px] mx-auto">
                            {t('solutions.section.inPersonDesc')}
                        </p>
                    </div>

                    {/* Column 2 */}
            <div className="solution-col p-8 md:border-r border-[#C6A25A]/30">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase mb-6 flex flex-col items-center">
                            <span className="text-[#C6A25A]">{t('solutions.section.virtualTitle1')}</span>
                            <span className="text-[#C6A25A]/70 font-medium">{t('solutions.section.virtualTitle2')}</span>
                        </h3>
                        <p className="text-[#4B5563] text-xl sm:text-2xl leading-relaxed max-w-[280px] mx-auto">
                            {t('solutions.section.virtualDesc')}
                        </p>
                    </div>

                    {/* Column 3 */}
                    <div className="solution-col p-8">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase mb-6 flex flex-col items-center">
                            <span className="text-[#C6A25A]">{t('solutions.section.hybridTitle1')}</span>
                            <span className="text-[#C6A25A]/70 font-medium">{t('solutions.section.hybridTitle2')}</span>
                        </h3>
                        <p className="text-[#4B5563] text-xl sm:text-2xl leading-relaxed max-w-[280px] mx-auto">
                            {t('solutions.section.hybridDesc')}
                        </p>
                    </div>
                </div>

                {/* Learn More Button */}
                <div className="flex flex-col items-center space-y-12">
                    <Link to="/solutions" className="solutions-btn inline-flex items-center px-8 py-3 rounded-md bg-gradient-to-r from-[#C6A25A] to-[#E2CF8B] text-white font-bold text-lg hover:shadow-lg transition-all duration-300 group">
                        {t('common.learnMoreLower')}
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

            </div>

            <ScrollDownButton label={t('common.next')} colorClassName="text-[#C6A25A]" className="bottom-6" />
        </section>
    );
};

export default SolutionsSection;
