import { useEffect } from 'react';
import gsap from 'gsap';
import Header from './Header';
import Footer from './Footer';
import { useTranslation } from 'react-i18next';

const SolutionsPage = () => {
    const { t } = useTranslation();
    useEffect(() => {
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            gsap.from(".solutions-page-title", {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: "power3.out"
            });
        });

        return () => ctx.revert();
    }, []);

    return (
    <div className="bg-[#F7F7F5] min-h-screen flex flex-col">
            <Header />

            <main className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center">
                <div className="text-center">
                    <h1 className="solutions-page-title text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02] text-[#0E1116] mb-6">
                        {t('solutions.pageTitleLeft')}{' '}
                        <span className="text-[#C6A25A] underline decoration-[#C6A25A] decoration-4 underline-offset-8">
                            {t('solutions.pageTitleAccent')}
                        </span>
                    </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-[#4B5563] max-w-2xl mx-auto">
                        {t('solutions.pageIntro')}
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default SolutionsPage;
