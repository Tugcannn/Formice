import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import formiceLogo from '../../images/formice_new.png';

const Header = () => {
    const [expanded, setExpanded] = useState(false);
    const { t, i18n } = useTranslation();

    const current = i18n.language?.startsWith('tr') ? 'tr' : 'en';
    const setLang = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/60 supports-[backdrop-filter]:bg-white/40 backdrop-blur-xl">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-3">
                    <div className="shrink-0">
                        <Link to="/" className="flex items-center">
                            <img className="w-auto h-16 sm:h-16" src={formiceLogo} alt="Formice Logo" />
                        </Link>
                    </div>

                    <div className="flex md:hidden">
                        <button
                            type="button"
                            className="text-[#0E1116]/80 hover:text-[#0E1116] transition-colors"
                            onClick={() => setExpanded(!expanded)}
                            aria-expanded={expanded}
                        >
                            {!expanded ? (
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <nav className="hidden md:flex md:items-center md:justify-end md:space-x-8">
                        <Link
                            to="/"
                            className="relative text-[15px] font-medium tracking-wide text-[#0E1116]/65 hover:text-[#0E1116]/90 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#0E1116]/50 after:transition-transform after:duration-200 hover:after:scale-x-100"
                        >
                            {t('nav.home')}
                        </Link>
                        <Link
                            to="/solutions"
                            className="relative text-[15px] font-medium tracking-wide text-[#0E1116]/65 hover:text-[#0E1116]/90 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#0E1116]/50 after:transition-transform after:duration-200 hover:after:scale-x-100"
                        >
                            {t('nav.solutions')}
                        </Link>
                        <Link
                            to="/approach"
                            className="relative text-[15px] font-medium tracking-wide text-[#0E1116]/65 hover:text-[#0E1116]/90 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#0E1116]/50 after:transition-transform after:duration-200 hover:after:scale-x-100"
                        >
                            {t('nav.approach')}
                        </Link>
                        <Link
                            to="/about"
                            className="relative text-[15px] font-medium tracking-wide text-[#0E1116]/65 hover:text-[#0E1116]/90 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#0E1116]/50 after:transition-transform after:duration-200 hover:after:scale-x-100"
                        >
                            {t('nav.about')}
                        </Link>
                        <Link
                            to="/contact"
                            className="relative text-[15px] font-medium tracking-wide text-[#0E1116]/65 hover:text-[#0E1116]/90 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#0E1116]/50 after:transition-transform after:duration-200 hover:after:scale-x-100"
                        >
                            {t('nav.contact')}
                        </Link>

                        <div className="flex items-center rounded-full border border-black/10 bg-white/50 backdrop-blur-md p-1">
                            <button
                                type="button"
                                onClick={() => setLang('tr')}
                                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${current === 'tr' ? 'bg-black/80 text-white' : 'text-[#0E1116]/60 hover:text-[#0E1116]/90 hover:bg-black/5'}`}
                                aria-pressed={current === 'tr'}
                            >
                                TR
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang('en')}
                                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${current === 'en' ? 'bg-black/80 text-white' : 'text-[#0E1116]/70 hover:text-[#0E1116] hover:bg-black/5'}`}
                                aria-pressed={current === 'en'}
                            >
                                EN
                            </button>
                        </div>
                    </nav>
                </div>

                {expanded && (
                    <nav>
            <div className="flex flex-col pt-6 pb-6 space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-bold tracking-widest text-gray-500">LANG</span>
                <div className="flex items-center rounded-full border border-black/10 bg-white/50 backdrop-blur-md p-1">
                                    <button
                                        type="button"
                                        onClick={() => setLang('tr')}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${current === 'tr' ? 'bg-black/80 text-white' : 'text-[#0E1116]/70 hover:text-[#0E1116] hover:bg-black/5'}`}
                                        aria-pressed={current === 'tr'}
                                    >
                                        TR
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLang('en')}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${current === 'en' ? 'bg-black/80 text-white' : 'text-[#0E1116]/70 hover:text-[#0E1116] hover:bg-black/5'}`}
                                        aria-pressed={current === 'en'}
                                    >
                                        EN
                                    </button>
                                </div>
                            </div>

                <Link to="/" className="text-[15px] font-medium tracking-wide text-[#0E1116]/80 hover:text-[#0E1116] transition-colors" onClick={() => setExpanded(false)}>{t('nav.home')}</Link>
                <Link to="/solutions" className="text-[15px] font-medium tracking-wide text-[#0E1116]/80 hover:text-[#0E1116] transition-colors" onClick={() => setExpanded(false)}>{t('nav.solutions')}</Link>
                <Link to="/approach" className="text-[15px] font-medium tracking-wide text-[#0E1116]/80 hover:text-[#0E1116] transition-colors" onClick={() => setExpanded(false)}>{t('nav.approach')}</Link>
                <Link to="/about" className="text-[15px] font-medium tracking-wide text-[#0E1116]/80 hover:text-[#0E1116] transition-colors" onClick={() => setExpanded(false)}>{t('nav.about')}</Link>
                <Link to="/contact" className="text-[15px] font-medium tracking-wide text-[#0E1116]/80 hover:text-[#0E1116] transition-colors" onClick={() => setExpanded(false)}>{t('nav.contact')}</Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
