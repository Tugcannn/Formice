import React, { useEffect } from 'react';
import gsap from 'gsap';
import Header from './Header';
import Footer from './Footer';
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();

    useEffect(() => {
        // Slightly delayed, staggered entrance for a more dynamic feel.
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.contact-animate-hero',
                { opacity: 0, y: 18 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    stagger: 0.12,
                    ease: 'power3.out',
                    delay: 0.15,
                }
            );

            gsap.fromTo(
                '.contact-animate-main',
                { opacity: 0, y: 22 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power3.out',
                    delay: 0.25,
                }
            );
        });

        return () => ctx.revert();
    }, []);
    return (
        <div className="contact-page bg-[#F7F7F5]">
            <Header />

            {/* Hero Section */}
            <div
                className="py-16 sm:py-24"
                style={{
                    background:
                        'radial-gradient(circle at 22% 38%, rgba(2,71,142,0.22), rgba(14,17,22,0.92) 70%), radial-gradient(circle at 75% 60%, rgba(198,162,90,0.16), rgba(14,17,22,0.95) 55%), #0E1116',
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="contact-animate-hero text-4xl font-extrabold tracking-tight leading-[1.02] text-[#F2F2F2] sm:text-5xl lg:text-6xl">
                        {t('contact.heroTitle')}
                    </h1>
                    <p className="contact-animate-hero mt-6 text-lg sm:text-xl leading-relaxed text-[#B8BCC4] max-w-2xl mx-auto">
                        {t('contact.heroDesc')}
                    </p>
                </div>
            </div>

            <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="contact-animate-main bg-white/75 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-black/10">
                        <h2 className="text-2xl font-bold tracking-tight text-[#0E1116] mb-8">{t('contact.formTitle')}</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="first-name" className="block text-sm font-medium text-[#4B5563]">{t('contact.firstName')}</label>
                                    <input type="text" id="first-name" name="first-name" className="mt-1 block w-full rounded-md border-black/10 shadow-sm focus:border-[#02478E] focus:ring-[#02478E] bg-white/80 p-3 outline-none" placeholder={t('contact.placeholders.firstName')} />
                                </div>
                                <div>
                                    <label htmlFor="last-name" className="block text-sm font-medium text-[#4B5563]">{t('contact.lastName')}</label>
                                    <input type="text" id="last-name" name="last-name" className="mt-1 block w-full rounded-md border-black/10 shadow-sm focus:border-[#02478E] focus:ring-[#02478E] bg-white/80 p-3 outline-none" placeholder={t('contact.placeholders.lastName')} />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-[#4B5563]">{t('contact.email')}</label>
                                <input type="email" id="email" name="email" className="mt-1 block w-full rounded-md border-black/10 shadow-sm focus:border-[#02478E] focus:ring-[#02478E] bg-white/80 p-3 outline-none" placeholder={t('contact.placeholders.email')} />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-[#4B5563]">{t('contact.subject')}</label>
                                <input type="text" id="subject" name="subject" className="mt-1 block w-full rounded-md border-black/10 shadow-sm focus:border-[#02478E] focus:ring-[#02478E] bg-white/80 p-3 outline-none" placeholder={t('contact.placeholders.subject')} />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-[#4B5563]">{t('contact.message')}</label>
                                <textarea id="message" name="message" rows="4" className="mt-1 block w-full rounded-md border-black/10 shadow-sm focus:border-[#02478E] focus:ring-[#02478E] bg-white/80 p-3 outline-none" placeholder={t('contact.placeholders.message')}></textarea>
                            </div>
                            <button type="submit" className="w-full bg-[#02478E] text-[#F2F2F2] font-semibold tracking-wide py-4 px-6 rounded-lg hover:bg-[#01356A] transition duration-300 shadow-lg hover:shadow-[#02478E]/25">
                                {t('contact.send')}
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Map */}
                    <div className="flex flex-col space-y-12">
                        <div className="contact-animate-main">
                            <h2 className="text-2xl font-bold tracking-tight text-[#0E1116] mb-6">{t('contact.locationTitle')}</h2>
                            <p className="text-[#4B5563] mb-8 leading-relaxed">
                                {t('contact.locationDesc')}
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-[rgba(2,71,142,0.10)] p-3 rounded-lg text-[#02478E]">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold tracking-tight text-[#0E1116]">{t('contact.addressLabel')}</h3>
                                        <p className="text-[#4B5563] text-sm">
                                            Fenerbahçe, Ahmet Mithat Efendi Cd. Ak Apt No:18 İç Kapı:13, 34726<br />
                                            Kadıköy/İstanbul
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-[rgba(2,71,142,0.10)] p-3 rounded-lg text-[#02478E]">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold tracking-tight text-[#0E1116]">{t('contact.email')}</h3>
                                        <p className="text-[#4B5563] text-sm">info@formice.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Google Maps Embed */}
                        <div className="contact-animate-main w-full h-80 rounded-2xl overflow-hidden shadow-lg border border-black/10">
                            <iframe
                                title="Formice Turizm A.Ş."
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.280432123456!2d29.0453379!3d40.9743844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab97792e242ef%3A0x8bfdcd6af7812af6!2sFormice%20Turizm%20A.%C5%9E.!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Contact;
