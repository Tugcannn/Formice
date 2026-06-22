import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Reusable scroll-down button.
 * Default behavior: scroll down by one viewport height from current position.
 */
const ScrollDownButton = ({
    label,
    colorClassName = 'text-[#C6A25A]',
    className = '',
    offset = 'viewport',
}) => {
    const { t } = useTranslation();
    const resolvedLabel = label ?? t('common.next');
    const handleClick = () => {
        const delta = offset === 'viewport' ? window.innerHeight : Number(offset) || 0;
        const targetScroll = window.scrollY + delta;
        
        // Use Lenis if available for smoother, slower scroll
        const lenis = window.__lenis;
        if (lenis && typeof lenis.scrollTo === 'function') {
            lenis.scrollTo(targetScroll, { 
                duration: 2.5,  // Slower duration (2.5 seconds)
                easing: (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1  // Smooth easing
            });
        } else {
            // Fallback to native smooth scroll
            window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            aria-label={typeof label === 'string' ? label : 'Scroll down'}
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer animate-bounce z-20 group ${className}`}
        >
            <div className="flex flex-col items-center">
                    {resolvedLabel ? (
                        <span className={`${colorClassName} text-xs font-bold tracking-widest uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                            {resolvedLabel}
                        </span>
                ) : null}
                <svg
                    width="46"
                    height="46"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={colorClassName}
                >
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </div>
        </button>
    );
};

export default ScrollDownButton;
