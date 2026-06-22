import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollDownButton from './ScrollDownButton';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const ManagementSection = () => {
    const { t } = useTranslation();
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate blocks
            const animateItems = gsap.utils.toArray('.animate-item');

            animateItems.forEach((item) => {
                gsap.fromTo(item,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            });

            // Animate Vertical Line
            gsap.fromTo(".vertical-line",
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 1.5,
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: ".vertical-line",
                        start: "top 70%",
                    }
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
    <section
            ref={sectionRef}
            className="relative min-h-screen py-20 overflow-hidden flex items-center"
            style={{
                background:
                    'radial-gradient(circle at 22% 38%, rgba(2,71,142,0.22), rgba(242,242,242,0.06) 42%, rgba(14,17,22,0.92) 72%), radial-gradient(circle at 75% 60%, rgba(198,162,90,0.14), rgba(14,17,22,0.95) 58%), #0E1116',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 relative">

                    {/* Vertical Divider (Hidden on mobile) */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#C6A25A]/35 vertical-line origin-top hidden md:block"></div>

                    {/* Left Column */}
                    <div className="md:pr-16 flex flex-col justify-between space-y-24">
                        {/* Top Text Block */}
                        <div className="animate-item text-right md:text-right">
                            <p className="text-[#B8BCC4] text-lg sm:text-xl font-normal leading-relaxed max-w-md ml-auto">
                                {t('management.leftTop')}
                            </p>
                        </div>

                        {/* Bottom Heading Block */}
                        <div className="animate-item md:text-right pt-20">
                            <h2 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02] text-[#F2F2F2]">
                                {t('management.leftBottom1')} <br />
                                <span className="text-[#C6A25A]">{t('management.leftBottom2')}</span> <br />
                                {t('management.leftBottom3')}
                            </h2>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="md:pl-16 flex flex-col justify-between space-y-16 mt-20 md:mt-0">
                        {/* Top Heading Block */}
                        <div className="animate-item">
                            <h2 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02] text-[#F2F2F2]">
                                {t('management.rightTop1')} <br />
                                <span className="text-[#C6A25A]">{t('management.rightTop2')}</span> <br />
                                {t('management.rightTop3')}
                            </h2>
                        </div>

                        {/* Middle Icon Block */}
                        <div className="animate-item py-8 flex justify-center md:justify-start">
                            <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-35 animate-pulse">
                                <path d="M50 10L90 30V70L50 90L10 70V30L50 10Z" stroke="currentColor" strokeWidth="1" className="text-[#C6A25A]" />
                                <path d="M50 20L80 35V65L50 80L20 65V35L50 20Z" stroke="currentColor" strokeWidth="1" className="text-[#C6A25A]" />
                                <path d="M50 30L70 40V60L50 70L30 60V40L50 30Z" stroke="currentColor" strokeWidth="1" className="text-[#C6A25A]" />
                            </svg>
                        </div>

                        {/* Bottom Text Block */}
                        <div className="animate-item">
                            <p className="text-[#B8BCC4] text-lg sm:text-xl font-normal leading-relaxed max-w-md">
                                {t('management.rightBottom')} <br />
                                <span className="font-semibold text-[#F2F2F2] block mt-6">
                                    {t('management.rightBottomStrong')}
                                </span>
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            <ScrollDownButton label={t('common.next')} colorClassName="text-[#C6A25A]" />
        </section>
    );
};

export default ManagementSection;
