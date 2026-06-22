import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import image4 from '../../images/image4.png';
import ScrollDownButton from './ScrollDownButton';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const HomeBanner = () => {
    const { t } = useTranslation();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".home-banner-title",
                { x: -80, opacity: 0 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1.6,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: ".home-banner",
                        start: "top 75%",
                    },
                }
            );

            gsap.fromTo(
                ".home-banner-divider",
                { scaleY: 0, transformOrigin: 'center' },
                {
                    scaleY: 1,
                    duration: 1.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".home-banner",
                        start: "top 75%",
                    },
                }
            );

            gsap.fromTo(
                ".home-banner-word",
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1.3,
                    stagger: 0.25,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".home-banner",
                        start: "top 75%",
                    },
                }
            );
        });
        return () => ctx.revert();
    }, []);

    return (
        <section className="home-banner relative w-full overflow-hidden min-h-screen flex items-center justify-center">
            <div className="absolute inset-0">
                <img
                    src={image4}
                    alt="Formice Experience"
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0E1116]/55"></div>
            </div>

            <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl w-full flex flex-col items-center sm:items-start translate-y-[-10px]">
                <div className="flex items-center space-x-6 sm:space-x-12 text-white text-center sm:text-left">
                    <div className="text-right home-banner-title">
                        <h2 className="text-6xl sm:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-none uppercase">
                            {t('home.banner.titleLine1')} <br /> {t('home.banner.titleLine2')}
                        </h2>
                    </div>

                    <div className="w-1.5 sm:w-2.5 h-36 sm:h-56 lg:h-72 bg-white home-banner-divider origin-center"></div>

                    <div className="flex flex-col justify-center">
                        <h3 className="home-banner-word text-3xl sm:text-5xl lg:text-7xl font-light text-white tracking-[0.15em] uppercase leading-tight">
                            {t('home.banner.w1')}
                        </h3>
                        <h3 className="home-banner-word text-3xl sm:text-5xl lg:text-7xl font-bold text-[#C6A25A] tracking-[0.15em] uppercase leading-tight">
                            {t('home.banner.w2')}
                        </h3>
                        <h3 className="home-banner-word text-3xl sm:text-5xl lg:text-7xl font-light text-white tracking-[0.15em] uppercase leading-tight">
                            {t('home.banner.w3')}
                        </h3>
                    </div>
                </div>
            </div>

            <ScrollDownButton label={t('common.next')} colorClassName="text-[#C6A25A]" />
        </section>
    );
};

export default HomeBanner;
