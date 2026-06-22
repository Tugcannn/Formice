import React, { useEffect } from 'react';
import formiceLogoLarge from '../../images/formice_new.png';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    useEffect(() => {
        // Keyboard navigation for footer links
        const footerLinks = document.querySelectorAll('footer a');
        footerLinks.forEach(link => {
            link.addEventListener('keydown', e => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    link.click();
                }
            });
        });
        // Cleanup on unmount
        return () => {
            footerLinks.forEach(link => {
                link.removeEventListener('keydown', () => { });
            });
        };
    }, []);

    return (
    <section className="bg-gradient-to-b from-white via-[#C6A25A]/12 to-[#C6A25A]/65 text-[#0E1116] py-12 border-t border-black/10" aria-label="Footer">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12 items-center">
                    {/* Left: text columns */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                            <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#0E1116] mb-6">{t('footer.contactTitle')}</h3>
                                <div className="space-y-4 text-[#4B5563] text-base leading-relaxed">
                                    <p>
                    <span className="block font-semibold tracking-tight text-[#0E1116]">{t('contact.addressLabel')}</span>
                                        Fenerbahce Mahallesi Ahmet Mithat Efendi Caddesi No:18 Daire:13 Kadikoy/Istanbul
                                    </p>
                                    <p>
                    <span className="block font-semibold tracking-tight text-[#0E1116]">{t('contact.phoneLabel')}</span>
                                        <a href="tel:+905449596577" className="text-[#0E1116] hover:text-[#02478E] transition-colors">+90 544 959 65 77</a>
                                    </p>
                                    <p>
                    <span className="block font-semibold tracking-tight text-[#0E1116]">{t('contact.email')}</span>
                                        <a href="mailto:info@formice.net" className="text-[#0E1116] hover:text-[#02478E] transition-colors break-all">info@formice.net</a>
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold tracking-tight text-[#0E1116] mb-6">{t('footer.companyTitle')}</h3>
                                <ul className="space-y-4">
                                        <li><a href="/" className="text-[#4B5563] hover:text-[#0E1116] transition-colors text-base">{t('nav.home')}</a></li>
                                        <li><a href="/solutions" className="text-[#4B5563] hover:text-[#0E1116] transition-colors text-base">{t('nav.solutions')}</a></li>
                                        <li><a href="/approach" className="text-[#4B5563] hover:text-[#0E1116] transition-colors text-base">{t('nav.approach')}</a></li>
                                        <li><a href="/about" className="text-[#4B5563] hover:text-[#0E1116] transition-colors text-base">{t('nav.about')}</a></li>
                                        <li><a href="/contact" className="text-[#4B5563] hover:text-[#0E1116] transition-colors text-base">{t('nav.contact')}</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right: logo (bigger area) */}
                    <div className="lg:col-span-3 flex items-center justify-center lg:justify-end">
                        <img
                            src={formiceLogoLarge}
                            alt="Formice"
                            className="w-full max-w-[560px] sm:max-w-[760px] lg:max-w-[1040px] xl:max-w-[1240px] h-auto object-contain"
                            loading="lazy"
                        />
                    </div>
                </div>
                <div className="pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                        <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-3 text-base text-[#4B5563]">
                            <a href="#" className="hover:text-[#0E1116] transition-colors">{t('footer.legal.terms')}</a>
                            <a href="#" className="hover:text-[#0E1116] transition-colors">{t('footer.legal.privacy')}</a>
                            <a href="#" className="hover:text-[#0E1116] transition-colors">{t('footer.legal.cookies')}</a>
                            <a href="#" className="hover:text-[#0E1116] transition-colors">{t('footer.legal.accessibility')}</a>
                        </div>
                        <p className="text-base text-[#4B5563]">
                            © {new Date().getFullYear()} Neuracast-ai. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Footer;
