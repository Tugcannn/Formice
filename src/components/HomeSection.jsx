import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import homeItemImage from '../assets/image.png';
import ScrollDownButton from './ScrollDownButton';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const HomeSection = () => {
    const { t } = useTranslation();
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".home-content", {
                opacity: 0,
                y: 50,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".home-section",
                    start: "top 80%",
                }
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <section className="home-section relative bg-[#F7F7F5] overflow-hidden min-h-screen flex items-center py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="home-content flex flex-col [@media(min-width:1000px)]:flex-row items-center justify-between gap-12 lg:gap-20">
                    <div className="w-full max-w-3xl [@media(min-width:1000px)]:max-w-none [@media(min-width:1000px)]:w-[45%] text-center [@media(min-width:1000px)]:text-left">
                        <h2 className="text-5xl sm:text-7xl font-black text-[#0E1116] leading-tight mb-8">
                            {t('home.title')} <br />
                            <span className="text-[#C6A25A]">{t('home.titleAccent')}</span>
                        </h2>
                        <p className="text-2xl text-[#4B5563] leading-relaxed mb-10">
                            {t('home.body')}
                        </p>
                        <div className="flex gap-4">
                            <button className="px-10 py-5 bg-[#02478E] text-[#F2F2F2] font-bold rounded-xl hover:bg-[#01356A] transition-colors shadow-xl text-lg">
                                {t('common.getStarted')}
                            </button>
                            <button className="px-10 py-5 border-2 border-[#02478E] text-[#02478E] font-bold rounded-xl hover:bg-[rgba(2,71,142,0.08)] transition-colors text-lg">
                                {t('common.learnMore')}
                            </button>
                        </div>
                    </div>
                    <div className="hidden [@media(min-width:1000px)]:block [@media(min-width:1000px)]:w-[55%] relative">
                        <div className="absolute -inset-8 bg-[rgba(198,162,90,0.12)] rounded-3xl blur-3xl"></div>
                        <img
                            src={homeItemImage}
                            alt="Home Section"
                            className="relative rounded-3xl shadow-2xl object-cover h-[650px] w-full"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>

            <ScrollDownButton label={t('common.next')} colorClassName="text-[#C6A25A]" />
        </section>
    );
};

export default HomeSection;
